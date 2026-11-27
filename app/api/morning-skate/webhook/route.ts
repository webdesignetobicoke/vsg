import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import nodemailer from 'nodemailer';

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
  // Stripe can send the same event twice; skip if we already emailed this one
  if (m.notified === 'true') return NextResponse.json({ received: true, duplicate: true });

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error('Morning Skate webhook: SMTP_USER / SMTP_PASS are not set, cannot email registration.');
    return NextResponse.json({ error: 'Email is not configured.' }, { status: 503 }); // Stripe will retry
  }

  const row = (k: string, v: unknown) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><strong>${k}</strong></td><td>${esc(v) || '—'}</td></tr>`;
  const html = `
    <h2>New Morning Skate registration (paid)</h2>
    <table cellpadding="0" cellspacing="0">
      ${row('Age group', m.age_group)}
      ${row('Block / dates', m.block)}
      ${row('Amount paid', `$${((pi.amount_received ?? pi.amount) / 100).toFixed(2)} ${String(pi.currency).toUpperCase()}`)}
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

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: NOTIFY_TO,
      replyTo: pi.receipt_email || undefined,
      subject: `Morning Skate registration – ${m.player_name} (${m.age_group ?? ''})`,
      html,
    });
  } catch (err) {
    console.error('Morning Skate webhook: email failed', err);
    return NextResponse.json({ error: 'Email failed.' }, { status: 502 }); // Stripe will retry
  }

  // remember that we emailed this payment so a repeat delivery doesn't send it again
  await fetch(`https://api.stripe.com/v1/payment_intents/${pi.id}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${stripeKey}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'metadata[notified]': 'true' }),
  }).catch(() => {});

  return NextResponse.json({ received: true });
}
