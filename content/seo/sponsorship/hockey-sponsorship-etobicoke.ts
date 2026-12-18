import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-sponsorship-etobicoke',
  title: 'Hockey Sponsorship in Etobicoke | Villani Sports Group',
  description:
    'Hockey sponsorship in Etobicoke from a local team: reach west-end hockey families through governed, multi-team programs. Contact Villani Sports Group.',
  h1: 'Hockey Sponsorship in Etobicoke',
  eyebrow: 'For Local Businesses',
  heroSubtitle: 'Local sponsorship opportunities from an Etobicoke-based hockey company.',
  intro: [
    'Hockey sponsorship Etobicoke families notice starts close to home, and so do we. Villani Sports Group is based in Etobicoke, and we spend our weeks in the same rinks as the families local businesses want to reach. We also run Morning Skate, our early-morning development program for competitive U10–U13 players at Canlan Etobicoke on Martin Grove Road.',
    'If you run a business in Etobicoke and want to support local hockey in a way that also grows your business, this page explains how VSG can help, and why a structured approach usually beats a one-off team sponsorship.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey sponsorship in Etobicoke", description: "How Etobicoke businesses can sponsor local hockey through one organized program." },
  sections: [
    {
      heading: 'Hockey Sponsorship Etobicoke Families Will Remember',
      paragraphs: [
        'Etobicoke is a hockey community. Families from Long Branch to Rexdale spend evenings and weekends at local rinks, and many of them drive past the same businesses on the way. For a restaurant, a dealership, a clinic or a financial adviser in the west end, those families are already your customers or could be.',
        'The west end also has a strong mix of competitive and house-league hockey, girls hockey and adult recreational hockey, so the audience spans young families, teenagers and adults who still play. That breadth gives local businesses several ways to connect.',
        'Sponsorship builds familiarity in a way most local advertising cannot. Parents remember the businesses that support their kids’ hockey, and that recognition carries into everyday decisions about where to eat, shop and bank.',
      ],
    },
    {
      heading: 'Local Sponsorship Opportunities, Properly Organized',
      paragraphs: [
        'Most local sponsorship opportunities in hockey arrive informally: a parent asks, a team needs help, a logo goes on a banner. VSG brings structure to that process by working with leagues and associations to package sponsorship centrally.',
      ],
      bullets: [
        'Defined categories, so your direct competitor is not sponsoring alongside you',
        'Clear tiers and consistent assets across participating teams',
        'One agreement and one point of contact, instead of chasing team managers each season',
        'Activation planned around the hockey calendar',
        'Reporting so you can see what your sponsorship delivered',
      ],
    },
    {
      heading: 'Sponsor a Hockey Team, or a Whole Community',
      paragraphs: [
        'If you want to sponsor a hockey team because a staff member’s child plays on it, that is a great thing to do, and the team will be grateful. If you want your business to be known across the west-end hockey community, a platform sponsorship goes further. One package can cover every team in an association, putting your name in front of far more families for the same effort.',
        'Youth hockey sponsorship at that scale also helps the association. Volunteers spend less time fundraising, revenue is more predictable, and families benefit from a better-funded program.',
      ],
    },
    {
      heading: 'Youth Hockey Sponsorship That Respects the Game',
      paragraphs: [
        'Local hockey runs on trust, and sponsorship should protect it. VSG governs activation standards so every sponsor’s presence is appropriate for a family environment, and hockey organizations keep full control of their operations, branding and community relationships.',
        'It also matters to how your business is seen. A clear, tasteful presence, such as recognition at a community event or a family offer that genuinely saves parents money, is remembered far more warmly than aggressive promotion at the rink.',
        'That balance matters to parents. A sponsor who supports the game without getting in its way earns goodwill that lasts well beyond one season.',
      ],
    },
    {
      heading: 'Getting Started',
      visuals: [
        {
          "type": "steps",
          "title": "How sponsoring through VSG works",
          "steps": [
            {
              "title": "Start a conversation",
              "text": "Tell us about your business, the communities you serve and your goals."
            },
            {
              "title": "Confirm what is open",
              "text": "We confirm which platforms and categories are available."
            },
            {
              "title": "Choose a tier",
              "text": "We recommend a tier and walk you through rights, activation and reporting."
            },
            {
              "title": "Sign one agreement",
              "text": "Contracting and renewals are handled centrally."
            }
          ]
        },
      ],
      paragraphs: [
        'Tell us about your business, where your customers are and what you would like sponsorship to achieve. We will let you know which local platforms and categories are available, recommend a tier, and explain exactly what is included before you commit.',
        'There is no obligation in that first conversation. If hockey is not the right fit for your business, we will tell you.',
        'Because we are local, we are happy to meet in person and talk through it over coffee in Etobicoke.',
      ],
      // TODO: confirm in-person meetings are offered, or remove the last sentence. Add a business address if you want one shown.
    },
  ],
  faqs: [
    {
      question: 'Is VSG based in Etobicoke?',
      answer: 'Yes. Villani Sports Group is based in Etobicoke and serves Toronto and the GTA.',
    },
    {
      question: 'Which local hockey organizations can I sponsor through VSG?',
      answer: 'Availability depends on current platforms and open categories. Contact us and we will share what is available in the west end.',
    },
    {
      question: 'Is sponsorship affordable for a small business?',
      answer: 'Packages are tiered, so there are options for local businesses as well as larger brands. We will recommend a tier that fits your budget.',
    },
    {
      question: 'Can I sponsor Morning Skate?',
      answer: 'Contact us to ask. Morning Skate is our own development program at Canlan Etobicoke.',
    },
  ],
  cta: {
    title: 'Support Local Hockey',
    subtitle: 'Talk to an Etobicoke-based team about sponsorship opportunities in the west end.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/hockey-sponsorship-toronto', '/rink-board-advertising', '/minor-hockey-sponsorship'),
  service: {
    name: 'Hockey Sponsorship in Etobicoke',
    serviceType: 'Local sports sponsorship',
    areaServed: ['Etobicoke', 'Toronto'],
    audience: 'Local businesses in Etobicoke',
  },
};

export default page;
