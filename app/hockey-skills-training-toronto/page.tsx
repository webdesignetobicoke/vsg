import SeoLandingPage from '@/components/seo/SeoLandingPage';
import { buildMetadata } from '@/lib/seo';
import page from '@/content/seo/training/hockey-skills-training-toronto';

// Copy for this page lives in content/seo/training/hockey-skills-training-toronto.ts
export const metadata = buildMetadata(page);

export default function Page() {
  return <SeoLandingPage page={page} />;
}
