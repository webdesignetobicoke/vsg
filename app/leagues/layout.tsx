// Search title and description for /leagues. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/leagues',
  title: 'Sponsorship for Hockey Leagues & Associations | VSG',
  description: 'VSG runs sponsorship sales, pricing and reporting for hockey leagues and associations, so volunteers can focus on the game and local identity stays.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
