import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import nodemailer from 'nodemailer';
import { location, morningSkatePrograms, formatDay } from '@/content/morningSkate';
import { readBlocks } from '@/lib/skateStore';

// Stripe calls this after a Morning Skate payment succeeds. We email Michael the registration.
// Setup: in Stripe → Developers → Webhooks, add an endpoint for https://YOUR-SITE/api/morning-skate/webhook
// listening to "payment_intent.succeeded", and put its signing secret in STRIPE_WEBHOOK_SECRET.

export const dynamic = 'force-dynamic';

const NOTIFY_TO = 'michael@villanisportsgroup.com';

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

// Checks the Stripe-Signature header (HMAC-SHA256 of "timestamp.payload") so only Stripe can trigger emails.
function validSignature(payload: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = parts.t;
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || sigs.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return false; // reject old/replayed requests
  const expected = createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex');
  return sigs.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!secret || !stripeKey) return NextResponse.json({ error: 'Webhook is not configured.' }, { status: 503 });

  const payload = await request.text();
  if (!validSignature(payload, request.headers.get('stripe-signature'), secret)) {
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  }

  const event = JSON.parse(payload);
  if (event.type !== 'payment_intent.succeeded') return NextResponse.json({ received: true });

  const pi = event.data.object;
  const m = pi.metadata ?? {};
  // only Morning Skate payments (they carry a player name) – ignore anything else on the Stripe account
  if (!m.player_name) return NextResponse.json({ received: true });
  const alreadyNotified = m.notified === 'true';
  const receiptSent = m.receipt_sent === 'true';
  if (alreadyNotified && (receiptSent || !pi.receipt_email)) return NextResponse.json({ received: true, duplicate: true });

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error('Morning Skate webhook: SMTP_USER / SMTP_PASS are not set, cannot email registration.');
    return NextResponse.json({ error: 'Email is not configured.' }, { status: 503 }); // Stripe will retry
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const amount = `$${((pi.amount_received ?? pi.amount) / 100).toFixed(2)} ${String(pi.currency).toUpperCase()}`;
  // remember what we have already emailed so a repeat delivery doesn't send it again
  const mark = (key: string) =>
    fetch(`https://api.stripe.com/v1/payment_intents/${pi.id}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${stripeKey}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ [`metadata[${key}]`]: 'true' }),
    }).catch(() => {});

  const row = (k: string, v: unknown) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><strong>${k}</strong></td><td>${esc(v) || '—'}</td></tr>`;

  // 1) registration details to Michael
  if (!alreadyNotified) {
    const html = `
      <h2>New Morning Skate registration (paid)</h2>
      <table cellpadding="0" cellspacing="0">
        ${row('Age group', m.age_group)}
        ${row('Block / dates', m.block)}
        ${row('Amount paid', amount)}
        ${row('Player', m.player_name)}
        ${row('Date of birth', m.birth_date)}
        ${row('Position', m.position)}
        ${row('Team / association', m.team)}
        ${row('Parent / guardian', m.guardian_name)}
        ${row('Email', pi.receipt_email)}
        ${row('Phone', m.phone)}
        ${row('Emergency contact', `${m.emergency_name ?? ''} – ${m.emergency_phone ?? ''}`)}
        ${row('Medical / allergies', m.medical)}
        ${row('Waiver accepted', m.waiver_accepted)}
        ${row('Stripe payment', pi.id)}
      </table>`;
    try {
      await transporter.sendMail({
        from,
        to: NOTIFY_TO,
        replyTo: pi.receipt_email || undefined,
        subject: `Morning Skate registration – ${m.player_name} (${m.age_group ?? ''})`,
        html,
      });
    } catch (err) {
      console.error('Morning Skate webhook: email to Michael failed', err);
      return NextResponse.json({ error: 'Email failed.' }, { status: 502 }); // Stripe will retry
    }
    await mark('notified');
  }

  // 2) confirmation / receipt to the parent
  if (pi.receipt_email && !receiptSent) {
    const program = morningSkatePrograms.find((p) => p.ageGroup === m.age_group);
    const block = (await readBlocks().catch(() => [])).find((b) => b.label === m.block);
    const dates = block ? block.sessionDates.map(formatDay).join(' · ') : '';
    const html = `
      <h2>You&apos;re registered – Morning Skate Hockey</h2>
      <p>Hi ${esc(m.guardian_name)},</p>
      <p>Thank you! We&apos;ve received your payment and ${esc(m.player_name)} is registered. Here are the details for your records.</p>
      <table cellpadding="0" cellspacing="0">
        ${row('Player', m.player_name)}
        ${row('Age group', m.age_group)}
        ${row('Block', m.block)}
        ${dates ? row('Session dates', dates) : ''}
        ${program ? row('Time', `${program.sessionTime} (${program.sessions} sessions, 60 minutes each)`) : ''}
        ${row('Location', `${location.name}, ${location.address}`)}
        ${row('Amount paid', amount)}
        ${row('Payment reference', pi.id)}
      </table>
      <p>Stripe may also email you its own payment receipt. If anything above looks wrong, just reply to this email.</p>
      <p>See you on the ice,<br>Villani Sports Group</p>`;
    try {
      await transporter.sendMail({
        from,
        to: pi.receipt_email,
        replyTo: NOTIFY_TO,
        subject: `Morning Skate registration confirmed – ${m.player_name}`,
        html,
      });
      await mark('receipt_sent');
    } catch (err) {
      console.error('Morning Skate webhook: receipt to parent failed', err);
      return NextResponse.json({ error: 'Receipt email failed.' }, { status: 502 }); // Stripe will retry just this one
    }
  }

  return NextResponse.json({ received: true });
}
