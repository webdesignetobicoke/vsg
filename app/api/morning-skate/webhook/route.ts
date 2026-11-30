import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import nodemailer from 'nodemailer';
import { location, morningSkatePrograms, formatDay } from '@/content/morningSkate';
import { readBlocks } from '@/lib/skateStore';
import { ensurePaidInvoice, sendStripeInvoiceEmail } from '@/lib/stripeInvoice';
import { registrationToMichael, registrationToParent } from '@/lib/emailTemplate';

// Stripe calls this after a Morning Skate payment succeeds. We email Michael the registration.
// Setup: in Stripe → Developers → Webhooks, add an endpoint for https://YOUR-SITE/api/morning-skate/webhook
// listening to "payment_intent.succeeded", and put its signing secret in STRIPE_WEBHOOK_SECRET.

export const dynamic = 'force-dynamic';

const NOTIFY_TO = 'michael@villanisportsgroup.com';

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
  // the parent's email is kept in metadata (not receipt_email) so Stripe doesn't send its own second email
  const parentEmail: string | undefined = m.guardian_email || pi.receipt_email || undefined;
  // only Morning Skate payments (they carry a player name) – ignore anything else on the Stripe account
  if (!m.player_name) return NextResponse.json({ received: true });
  const alreadyNotified = m.notified === 'true';
  const receiptSent = m.receipt_sent === 'true';
  if (alreadyNotified && (receiptSent || !parentEmail)) return NextResponse.json({ received: true, duplicate: true });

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

  // 1) registration details to Michael
  if (!alreadyNotified) {
    const html = registrationToMichael({
      ageGroup: m.age_group, block: m.block, amount, player: m.player_name, birth: m.birth_date, position: m.position,
      team: m.team, guardian: m.guardian_name, email: parentEmail, phone: m.phone, emergencyName: m.emergency_name,
      emergencyPhone: m.emergency_phone, medical: m.medical, waiver: m.waiver_accepted, paymentId: pi.id,
    });
    try {
      await transporter.sendMail({
        from,
        to: NOTIFY_TO,
        replyTo: parentEmail || undefined,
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
  if (parentEmail && !receiptSent) {
    const program = morningSkatePrograms.find((p) => p.ageGroup === m.age_group);
    const block = (await readBlocks().catch(() => [])).find((b) => b.label === m.block);
    const invoice = await ensurePaidInvoice(stripeKey, pi); // null if it failed – the email still goes out
    // Stripe emails the invoice itself; only if that fails do we send our own confirmation instead
    if (invoice && (await sendStripeInvoiceEmail(stripeKey, pi))) {
      await mark('receipt_sent');
      return NextResponse.json({ received: true });
    }
    const html = registrationToParent({
      invoice,
      guardian: m.guardian_name, player: m.player_name, ageGroup: m.age_group, block: m.block,
      dates: block?.sessionDates.map(formatDay),
      time: program ? `${block?.sessionTime?.trim() || program.sessionTime} (${program.sessions} sessions, 60 minutes each)` : undefined,
      locationName: location.name, locationAddress: location.address, amount, paymentId: pi.id,
    });
    try {
      await transporter.sendMail({
        from,
        to: parentEmail,
        replyTo: NOTIFY_TO,
        subject: invoice?.number ? `Invoice ${invoice.number} – Morning Skate Hockey (Paid)` : `Morning Skate registration confirmed – ${m.player_name}`,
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
