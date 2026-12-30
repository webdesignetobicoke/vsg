// Search title and description for /why-vsg. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/why-vsg',
  title: 'Why Villani Sports Group | Hockey Sponsorship Platform',
  description: 'VSG is a purpose-built hockey sponsorship platform: one strategy, one pricing framework and revenue tied to sponsor performance and renewal.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
