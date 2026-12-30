// Search title and description for /solution. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/solution',
  title: 'The VSG Model: Aggregated Hockey Sponsorship | VSG',
  description: 'How VSG turns fragmented team-by-team sponsorship into one governed platform with set categories, central pricing, contracts and sponsor reporting.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
