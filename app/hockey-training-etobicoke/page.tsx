import SeoLandingPage from '@/components/seo/SeoLandingPage';
import { buildMetadata } from '@/lib/seo';
import page from '@/content/seo/training/hockey-training-etobicoke';

// Copy for this page lives in content/seo/training/hockey-training-etobicoke.ts
export const metadata = buildMetadata(page);

export default function Page() {
  return <SeoLandingPage page={page} />;
}
