import type { Metadata } from 'next';
import Link from 'next/link';
import { Kanit, Rajdhani, Red_Hat_Display } from 'next/font/google';
import { notFound } from 'next/navigation';
import { MORNING_SKATE_LIVE, location } from '@/content/morningSkate';
import ConversionTracker from '@/components/ConversionTracker';

const kanit = Kanit({ subsets: ['latin'], weight: ['800', '900'], style: 'italic', display: 'swap' });
const rajdhani = Rajdhani({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap' });
const redHat = Red_Hat_Display({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Thank You | Morning Skate Hockey',
  robots: { index: false, follow: false },
};

// Stripe redirects here after payment with ?payment_intent=pi_...; we confirm the status with Stripe directly.
async function getPayment(id: string | undefined) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!id || !/^pi_[A-Za-z0-9]+$/.test(id) || !secret) return null;
  const res = await fetch(`https://api.stripe.com/v1/payment_intents/${id}`, {
    headers: { Authorization: `Bearer ${secret}` },
    cache: 'no-store',
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function ThankYouPage({ searchParams }: { searchParams: { payment_intent?: string } }) {
  if (!MORNING_SKATE_LIVE) notFound();
  const payment = await getPayment(searchParams.payment_intent);
  const paid = payment?.status === 'succeeded';
  const meta = payment?.metadata ?? {};

  const rows: [string, string][] = paid
    ? [
        ['Program', `Morning Skate Hockey${meta.age_group ? ` – ${meta.age_group}` : ''}`],
        ...(meta.block ? ([['Block', meta.block]] as [string, string][]) : []),
        ['Amount paid', `$${(payment.amount_received / 100).toFixed(2)} CAD`],
        ['Location', `${location.name}, ${location.address}`],
      ]
    : [];

  return (
    <div className={`${redHat.className} bg-navy-dark text-white min-h-screen`}>
      {paid ? (
        // the paid registration – counted once per payment, so refreshing this page doesn't double count
        <ConversionTracker
          event="purchase"
          onceKey={payment.id}
          params={{
            transaction_id: payment.id,
            currency: 'CAD',
            value: payment.amount_received / 100,
            items: [
              {
                item_id: meta.program_id || 'morning-skate',
                item_name: `Morning Skate Hockey${meta.age_group ? ` ${meta.age_group}` : ''}`,
                item_variant: meta.block,
                price: payment.amount_received / 100,
                quantity: 1,
              },
            ],
          }}
        />
      ) : (
        <ConversionTracker event="payment_not_confirmed" />
      )}
      <section className="pt-52 md:pt-64 pb-24 bg-gradient-to-br from-navy-dark via-navy to-navy-dark relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-orange" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {paid ? (
            <>
              <h1 className={`${kanit.className} uppercase leading-[0.95] text-5xl md:text-7xl`}>
                <span className="block text-orange">You&apos;re in.</span>
                <span className="block">Thank you.</span>
              </h1>
              <p className="text-white/80 text-lg mt-6">
                Payment received{meta.player_name ? <> for <strong>{meta.player_name}</strong></> : null}. A receipt has been sent to
                your email.
              </p>

              <dl className="text-left border border-white/10 bg-white/[0.03] mt-10 divide-y divide-white/10">
                {rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 px-6 py-3 text-sm">
                    <dt className={`${rajdhani.className} uppercase tracking-[0.15em] text-white/70`}>{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-white/60 text-sm mt-6">
                Questions? Reach us through the <Link href="/contact" className="text-orange underline">contact page</Link>.
              </p>
              <Link href="/" className="btn-primary px-8 py-4 text-sm mt-8">
                Back to home
              </Link>
            </>
          ) : (
            <>
              <h1 className={`${kanit.className} uppercase leading-[0.95] text-4xl md:text-6xl`}>
                We couldn&apos;t confirm your payment
              </h1>
              <p className="text-white/75 text-lg mt-6">
                If you were charged, please <Link href="/contact" className="text-orange underline">contact us</Link> and we&apos;ll
                sort it out. Otherwise you can try registering again.
              </p>
              <Link href="/morning-skate#register" className="btn-primary px-8 py-4 text-sm mt-8">
                Back to registration
              </Link>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
