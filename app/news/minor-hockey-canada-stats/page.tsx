import SeoArticle from '@/components/seo/SeoArticle';
import { buildMetadata } from '@/lib/seo';
import article from '@/content/seo/blog/minor-hockey-canada-stats';

// Copy for this article lives in content/seo/blog/minor-hockey-canada-stats.ts
export const metadata = buildMetadata(article, 'article');

export default function Page() {
  return <SeoArticle article={article} />;
}
