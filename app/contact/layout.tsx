// Search title and description for /contact. Added as a separate file so the page itself is unchanged.
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  path: '/contact',
  title: 'Contact Villani Sports Group | Hockey Sponsorship Toronto',
  description: 'Talk to Villani Sports Group about hockey sponsorship for your league, association or brand. Inquiries reviewed by Michael Villani within 1–2 days.',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
