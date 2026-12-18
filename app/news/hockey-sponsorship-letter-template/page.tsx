import SeoArticle from '@/components/seo/SeoArticle';
import { buildMetadata } from '@/lib/seo';
import article from '@/content/seo/blog/hockey-sponsorship-letter-template';

// Copy for this article lives in content/seo/blog/hockey-sponsorship-letter-template.ts
export const metadata = buildMetadata(article, 'article');

export default function Page() {
  return <SeoArticle article={article} />;
}
