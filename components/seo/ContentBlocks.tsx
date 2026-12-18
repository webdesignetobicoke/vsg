import Link from 'next/link';
import type { ContentSection, FaqItem, RelatedLink } from '@/lib/seo';
import { VisualBlock } from '@/components/seo/Visuals';

export function Paragraphs({ items, className = 'text-gray-700 text-lg leading-relaxed' }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((p) => (
        <p key={p.slice(0, 48)} className={className}>
          {p}
        </p>
      ))}
    </>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((b) => (
        <li key={b.slice(0, 48)} className="flex gap-3 text-gray-700 text-lg leading-relaxed">
          <span className="mt-2.5 h-2 w-2 shrink-0 bg-orange" aria-hidden="true" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function SectionBody({ section }: { section: ContentSection }) {
  return (
    <div className="space-y-6">
      <Paragraphs items={section.paragraphs} />
      {section.bullets && <Bullets items={section.bullets} />}
      {section.visuals?.map((v, i) => <VisualBlock key={i} v={v} />)}
      {section.subsections?.map((sub) => (
        <div key={sub.heading} className="space-y-4 pt-2">
          <h3 className="font-display font-bold text-2xl text-navy">{sub.heading}</h3>
          <Paragraphs items={sub.paragraphs} />
          {sub.bullets && <Bullets items={sub.bullets} />}
        </div>
      ))}
    </div>
  );
}

export function FaqList({ faqs, heading = 'Frequently Asked Questions' }: { faqs: FaqItem[]; heading?: string }) {
  return (
    <div>
      <div className="section-eyebrow">FAQ</div>
      <div className="accent-bar" />
      <h2 className="section-title mb-10">{heading}</h2>
      <div className="space-y-4">
        {faqs.map((f) => (
          <details key={f.question} className="group bg-white border border-gray-100 border-l-4 border-l-orange shadow-sm">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 p-6 font-display font-bold text-xl text-navy">
              <h3 className="leading-snug">{f.question}</h3>
              <span className="text-orange text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-6 pb-6 text-gray-700 text-lg leading-relaxed">{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function RelatedPages({ links }: { links: RelatedLink[] }) {
  return (
    <section className="py-20 bg-white" aria-labelledby="related-pages">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-eyebrow">Keep Exploring</div>
        <div className="accent-bar" />
        <h2 id="related-pages" className="section-title mb-10">
          Related Pages
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex h-full flex-col gap-2 bg-slate-custom border-l-4 border-orange p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="font-display font-bold text-xl text-navy uppercase tracking-tight group-hover:text-orange transition-colors">
                  {l.label}
                </span>
                <span className="text-gray-600 text-base leading-relaxed">{l.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
