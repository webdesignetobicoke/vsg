import SeoLandingPage from '@/components/seo/SeoLandingPage';
import { buildMetadata } from '@/lib/seo';
import page from '@/content/seo/sponsorship/sponsorship-for-hockey-associations';

// Copy for this page lives in content/seo/sponsorship/sponsorship-for-hockey-associations.ts
export const metadata = buildMetadata(page);

export default function Page() {
  return <SeoLandingPage page={page} />;
}
