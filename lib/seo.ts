// Shared types and helpers for the local SEO landing pages and articles.
// Page copy lives in content/seo/** – edit text there, not here.
import type { Metadata } from 'next';

export const SITE_URL = 'https://www.villanisportsgroup.com';
export const SITE_NAME = 'Villani Sports Group';

export type FaqItem = { question: string; answer: string };

export type ContentSection = {
  heading: string; // rendered as an H2
  paragraphs: string[];
  bullets?: string[];
  // optional H3 sub-sections (used mostly in articles)
  subsections?: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

export type RelatedLink = { href: string; label: string; description: string };

export type ServiceSchema = {
  name: string;
  serviceType: string;
  areaServed: string[]; // e.g. ['Etobicoke', 'Toronto']
  audience: string;
};

export type LandingPageContent = {
  path: string; // e.g. '/hockey-training-etobicoke'
  title: string; // <title> tag, used exactly as written
  description: string; // meta description, 140–155 characters
  h1: string;
  eyebrow: string;
  heroSubtitle: string;
  intro: string[]; // opening paragraphs – main keyword appears here
  sections: ContentSection[];
  faqs: FaqItem[];
  cta: { title: string; subtitle: string; buttonLabel: string; buttonHref: string };
  related: RelatedLink[];
  service?: ServiceSchema;
  showMorningSkateFacts?: boolean; // training pages: show the live program details from content/morningSkate.ts
};

export type ArticleContent = {
  path: string; // e.g. '/news/hockey-fundraising-ideas'
  title: string;
  description: string;
  h1: string;
  datePublished: string; // YYYY-MM-DD
  dateModified?: string;
  summary: string; // lead paragraph under the hero
  intro: string[];
  sections: ContentSection[];
  faqs?: FaqItem[];
  cta: { title: string; subtitle: string; buttonLabel: string; buttonHref: string };
  related: RelatedLink[];
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;

export function buildMetadata(page: { path: string; title: string; description: string }, type: 'website' | 'article' = 'website'): Metadata {
  const url = absoluteUrl(page.path);
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: SITE_NAME,
      locale: 'en_CA',
      type,
    },
  };
}

const organization = {
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/vsg-logo.png`,
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(page: LandingPageContent) {
  if (!page.service) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.service.name,
    serviceType: page.service.serviceType,
    description: page.description,
    url: absoluteUrl(page.path),
    provider: organization,
    areaServed: page.service.areaServed.map((name) => ({ '@type': 'City', name })),
    audience: { '@type': 'Audience', audienceType: page.service.audience },
  };
}

export function faqSchema(faqs: FaqItem[] | undefined) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function articleSchema(article: ArticleContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.h1,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    url: absoluteUrl(article.path),
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(article.path) },
    image: `${SITE_URL}/vsg-logo.png`,
    inLanguage: 'en-CA',
    author: organization,
    publisher: organization,
  };
}
