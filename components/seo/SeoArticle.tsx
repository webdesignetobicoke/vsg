// Template for SEO articles under /news. Matches the look of app/news/[slug]/page.tsx.
import Link from 'next/link';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/seo/JsonLd';
import { FaqList, Paragraphs, RelatedPages, SectionBody } from '@/components/seo/ContentBlocks';
import { articleSchema, breadcrumbSchema, faqSchema, videoSchema, SITE_NAME, type ArticleContent } from '@/lib/seo';
import { VideoEmbed } from '@/components/seo/Visuals';

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function SeoArticle({ article }: { article: ArticleContent }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Latest News', path: '/news' },
            { name: article.h1, path: article.path },
          ]),
          articleSchema(article),
          faqSchema(article.faqs),
          videoSchema(article.video, article.path),
        ]}
      />

      {/* HERO */}
      <section className="relative rink-bg pt-52 md:pt-60 pb-32 hero-clip overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 orange-strip" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-orange text-sm uppercase tracking-wider font-bold mb-4">
            <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time> · {SITE_NAME}
          </div>
          <h1 className="font-display font-black text-4xl md:text-6xl text-white uppercase leading-tight tracking-tight">{article.h1}</h1>
        </div>
      </section>

      {/* ARTICLE */}
      <section className="py-24 bg-slate-custom">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="bg-white border-t-4 border-orange shadow-md p-8 md:p-12">
            <p className="text-2xl font-display font-semibold text-navy leading-snug mb-8">{article.summary}</p>
            <div className="space-y-6">
              <Paragraphs items={article.intro} />
              <VideoEmbed video={article.video} />
              {article.sections.map((section) => (
                <div key={section.heading} className="space-y-6">
                  <h2 className="font-display font-bold text-3xl text-navy pt-4">{section.heading}</h2>
                  <SectionBody section={section} />
                </div>
              ))}
            </div>
          </article>

          {article.faqs && article.faqs.length > 0 && (
            <div className="mt-16">
              <FaqList faqs={article.faqs} />
            </div>
          )}

          <div className="mt-10 text-center">
            <Link href="/news" className="text-orange font-semibold uppercase tracking-wider text-sm">
              ‹ Back to Latest News
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner title={article.cta.title} subtitle={article.cta.subtitle} buttonLabel={article.cta.buttonLabel} buttonHref={article.cta.buttonHref} />

      <RelatedPages links={article.related} />
    </>
  );
}
