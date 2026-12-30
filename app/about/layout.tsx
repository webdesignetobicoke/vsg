// Search title and description for /about. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/about',
  title: 'About Villani Sports Group | Founder Michael Villani',
  description: 'Meet Michael Villani, founder of Villani Sports Group, with 15+ years building corporate partnerships across Canadian hockey, sport and entertainment.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
