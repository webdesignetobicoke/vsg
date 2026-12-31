// Template for the local SEO service and location pages. Copy comes from content/seo/**.
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/seo/JsonLd';
import MorningSkateFacts from '@/components/seo/MorningSkateFacts';
import { FaqList, Paragraphs, RelatedPages, SectionBody } from '@/components/seo/ContentBlocks';
import { breadcrumbSchema, faqSchema, serviceSchema, videoSchema, type LandingPageContent } from '@/lib/seo';
import { VideoEmbed } from '@/components/seo/Visuals';

export default function SeoLandingPage({ page }: { page: LandingPageContent }) {
  const isTraining = !!page.showMorningSkateFacts;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: page.h1, path: page.path },
          ]),
          serviceSchema(page),
          faqSchema(page.faqs),
          videoSchema(page.video, page.path),
        ]}
      />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        subtitle={page.heroSubtitle}
        ctas={[{ label: page.cta.buttonLabel, href: page.cta.buttonHref }]}
      />

      {/* INTRO */}
      <section className="py-20 bg-white">
        <div className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${isTraining ? 'grid lg:grid-cols-[1fr_360px] gap-12 items-start' : ''}`}>
          <div className={`space-y-6 ${isTraining ? '' : 'max-w-3xl'}`}>
            <Paragraphs items={page.intro} className="text-gray-700 text-lg md:text-xl leading-relaxed" />
            <VideoEmbed video={page.video} />
          </div>
          {isTraining && <MorningSkateFacts />}
        </div>
      </section>

      {/* MAIN SECTIONS */}
      {page.sections.map((section, i) => (
        <section key={section.heading} className={`py-20 ${i % 2 === 0 ? 'bg-slate-custom' : 'bg-white'}`}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="accent-bar" />
            <h2 className="section-title mb-8">{section.heading}</h2>
            <SectionBody section={section} />
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className={`py-20 ${page.sections.length % 2 === 0 ? 'bg-slate-custom' : 'bg-white'}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqList faqs={page.faqs} />
        </div>
      </section>

      <CtaBanner title={page.cta.title} subtitle={page.cta.subtitle} buttonLabel={page.cta.buttonLabel} buttonHref={page.cta.buttonHref} />

      <RelatedPages links={page.related} />
    </>
  );
}
