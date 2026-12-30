// Search title and description for /what-we-do. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/what-we-do',
  title: 'What We Do: Hockey Sponsorship Sales & Strategy | VSG',
  description: 'VSG handles sponsorship sales, activation, category governance and reporting for junior, minor, girls and senior hockey organizations in Canada.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
