import SeoLandingPage from '@/components/seo/SeoLandingPage';
import { buildMetadata } from '@/lib/seo';
import page from '@/content/seo/training/u10-u11-hockey-training';

// Copy for this page lives in content/seo/training/u10-u11-hockey-training.ts
export const metadata = buildMetadata(page);

export default function Page() {
  return <SeoLandingPage page={page} />;
}
