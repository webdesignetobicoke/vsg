import SeoArticle from '@/components/seo/SeoArticle';
import { buildMetadata } from '@/lib/seo';
import article from '@/content/seo/blog/what-is-power-skating';

// Copy for this article lives in content/seo/blog/what-is-power-skating.ts
export const metadata = buildMetadata(article, 'article');

export default function Page() {
  return <SeoArticle article={article} />;
}
