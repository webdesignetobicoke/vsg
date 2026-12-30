// Search title and description for /sponsors. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/sponsors',
  title: 'Hockey Sponsorship for Corporate Partners | VSG',
  description: 'Reach Canadian hockey families through one governed platform: protected categories, one contract, standard reporting and measurable sponsor ROI.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
