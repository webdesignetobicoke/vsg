// Shown after the contact form is sent. Not indexed; used as the "lead" conversion page in analytics.
import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ConversionTracker from '@/components/ConversionTracker';

export const metadata: Metadata = {
  title: 'Thank You | Villani Sports Group',
  robots: { index: false, follow: false },
};

export default function ContactThankYouPage() {
  return (
    <>
      <ConversionTracker event="generate_lead" flagKey="vsg_lead" flagParam="lead_type" params={{ form: 'contact' }} />

      <PageHero
        eyebrow="Inquiry received"
        title="Thank You"
        subtitle="Michael Villani will personally follow up within 1–2 business days to schedule your introductory discussion."
        ctas={[
          { label: 'Back to Home', href: '/' },
          { label: 'Why VSG', href: '/why-vsg', variant: 'outline' },
        ]}
      />

      <section className="py-20 bg-slate-custom">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-orange rounded-sm p-10 text-center">
            <div className="text-orange text-5xl font-display font-black mb-4">✓</div>
            <h2 className="font-display font-black text-2xl text-navy uppercase mb-3">Your message is on its way</h2>
            <p className="text-gray-500 text-base leading-relaxed">
              A confirmation email is on its way to you. If you don&apos;t see it, check your spam folder or write to{' '}
              <a href="mailto:michael@villanisportsgroup.com" className="text-orange font-semibold">
                michael@villanisportsgroup.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
