// Search title and description for /mission. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/mission',
  title: 'Our Mission | Villani Sports Group',
  description: 'Villani Sports Group organizes Canadian hockey into sponsor-ready platforms that support long-term corporate investment and keep local identity intact.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
