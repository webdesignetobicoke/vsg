import SeoArticle from '@/components/seo/SeoArticle';
import { buildMetadata } from '@/lib/seo';
import article from '@/content/seo/blog/how-to-get-sponsors-for-a-hockey-team';

// Copy for this article lives in content/seo/blog/how-to-get-sponsors-for-a-hockey-team.ts
export const metadata = buildMetadata(article, 'article');

export default function Page() {
  return <SeoArticle article={article} />;
}
