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
  // Hockey training landing pages
  { path: '/hockey-training-etobicoke', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-training-toronto', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-training-mississauga', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-skills-training-toronto', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-clinics-toronto', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/aaa-hockey-training', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/u10-u11-hockey-training', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/u12-u13-hockey-training', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/youth-hockey-development-program', changeFrequency: 'monthly', priority: 0.7 },
  // Hockey sponsorship landing pages
  { path: '/hockey-sponsorship-etobicoke', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-sponsorship-toronto', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-sponsorship-packages', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/corporate-hockey-sponsorship', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/hockey-advertising', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/rink-board-advertising', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/sponsor-a-hockey-team', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/minor-hockey-sponsorship', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/junior-a-hockey-sponsorship', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/sponsorship-for-hockey-associations', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/sports-marketing-agency-toronto', changeFrequency: 'monthly', priority: 0.7 },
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
