import { MetadataRoute } from 'next'
import { readNews } from '@/lib/newsStore'

// Rendered per request so articles published from /admin/news show up immediately.
export const dynamic = 'force-dynamic'

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.villanisportsgroup.com').replace(/\/$/, '')

// Public pages only. Not listed on purpose: /admin/*, /api/*, /morning-skate/thank-you (all noindex / non-pages).
const pages: { path: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
  { path: '', changeFrequency: 'weekly', priority: 1 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/what-we-do', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/why-vsg', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/solution', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/leagues', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/sponsors', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/mission', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/morning-skate', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/news', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const news = await readNews() // newest first

  // Only posts with their own article page (/news/[slug]); the rest link out to other sites.
  const articles: MetadataRoute.Sitemap = news
    .filter((it) => it.body && it.slug)
    .map((it) => ({
      url: `${baseUrl}/news/${it.slug}`,
      lastModified: new Date(`${it.date}T12:00:00`),
      changeFrequency: 'yearly',
      priority: 0.5,
    }))

  const latestNews = news[0] ? new Date(`${news[0].date}T12:00:00`) : undefined

  return [
    ...pages.map(({ path, changeFrequency, priority }) => ({
      url: `${baseUrl}${path}`,
      ...(path === '/news' && latestNews ? { lastModified: latestNews } : {}),
      changeFrequency,
      priority,
    })),
    ...articles,
  ]
}
