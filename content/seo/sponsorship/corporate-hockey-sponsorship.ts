import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/corporate-hockey-sponsorship',
  title: 'Corporate Hockey Sponsorship in Canada | VSG',
  description:
    'Corporate sponsorship in Canadian hockey, built for brands: platform-level reach, category exclusivity and standard reporting. Contact VSG to talk options.',
  h1: 'Corporate Hockey Sponsorship',
  eyebrow: 'For Regional & National Brands',
  heroSubtitle: 'Fewer partners. Larger commitments. One accountable platform.',
  intro: [
    'Corporate sponsorship decisions get made in boardrooms, not dressing rooms. A national or regional brand needs scale, protection and proof before it commits, and for years grassroots and junior hockey struggled to offer any of the three. Most opportunities came one team at a time, with inconsistent assets and little reporting.',
    'Villani Sports Group was created to give corporate sponsors a better option. We aggregate Junior A leagues and large minor hockey associations into centralized, sponsor-ready platforms, so a brand can invest in Canadian hockey at a meaningful scale with one contract, one rate card and one standard of delivery.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Corporate hockey sponsorship", description: "How corporate partners reach hockey families at platform scale with VSG." },
  sections: [
    {
      heading: 'What Corporate Sponsors Now Expect',
      paragraphs: [
        'The sponsorship market has shifted. Brands are consolidating spend with fewer, higher-impact partners, and they expect four things as a minimum before they invest.',
      ],
      bullets: [
        'Fewer partners, larger commitments: one strong relationship instead of dozens of small ones',
        'Protected categories and exclusivity: clear rules that keep competitors out',
        'Central governance and accountability: one contracted authority and one reporting standard',
        'Measurable delivery and ROI: proof of activation, visibility and value delivered',
      ],
    },
    {
      heading: 'Corporate Sponsorship in Canada, at Platform Scale',
      paragraphs: [
        'Corporate sponsorship in Canada has long favoured professional properties because they could offer what brands need. VSG brings the same discipline to junior and minor hockey. Every platform is organized around defined categories, exclusivity rules, standardized asset bundles and centralized pricing and contracting.',
        'The audience is significant. Canada has roughly 600,000 registered hockey players, more than 3,000 rinks that act as year-round community hubs and over 230,000 registered team personnel. Hockey families spend an average of $1,000 to $1,500 per player each year, making them high-frequency, needs-based consumers.',
      ],
    },
    {
      heading: 'Corporate Sponsorship Sales, Led by Experience',
      paragraphs: [
        'VSG’s approach to corporate sponsorship sales is founder-led. Outreach comes from senior people speaking directly with decision-makers at regional and national brands, not from junior sales staff or volunteers.',
        'The team behind VSG brings national sales leadership from a major consumer brand and partnership experience with properties including the Canadian Hockey League, the Ontario Hockey League, the Memorial Cup, Toronto FC and Canada Soccer, along with a lifelong connection to the game as junior players and minor hockey coaches. Sponsors deal directly with that team.',
      ],
    },
    {
      heading: 'How a Corporate Partnership Runs',
      visuals: [
        {
          "type": "table",
          "title": "What your stakeholders see",
          "columns": [
            "Team",
            "What they get"
          ],
          "rows": [
            [
              "Procurement",
              "One supplier and one contract"
            ],
            [
              "Marketing",
              "A defined set of assets and a reporting schedule"
            ],
            [
              "Leadership",
              "A partnership that can be evaluated, renewed and expanded on its merits"
            ]
          ]
        },
      ],
      paragraphs: [
        'Once a partnership is signed, VSG stays involved for the full term. We govern activation standards, coordinate delivery across participating teams and venues, and provide consistent reporting so your team can evaluate performance the same way every season.',
        'Partnerships are structured for the long term. VSG prioritizes multi-year agreements and structured renewals, allowing sponsors to grow with the platform as new leagues and associations join.',
        'For your internal stakeholders, that structure is a relief. Procurement sees one supplier and one contract. Marketing sees a defined set of assets and a reporting schedule. Leadership sees a partnership that can be evaluated, renewed and expanded on its merits, rather than a scattered list of small community donations.',
      ],
    },
    {
      heading: 'Categories We Prioritize',
      paragraphs: [
        'Our platforms focus on categories with a natural fit for hockey families: quick-service restaurants and family dining, financial services, automotive and mobility, grocery and food retail, apparel and lifestyle, and telecom and technology.',
        'Each of these categories touches a hockey family’s week: meals between school and the rink, the vehicle that gets them there, the bank that helps them budget for the season, the phone that keeps the team group chat running. That everyday relevance is what turns visibility into preference.',
        'If your category is not on that list, it may still be a fit. Tell us about your brand and your goals, and we will tell you honestly whether hockey is the right place for your investment.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What makes VSG different from sponsoring a team directly?',
      answer: 'You get platform-wide reach, category exclusivity, consistent assets and standardized reporting through one contract, instead of many separate team deals.',
    },
    {
      question: 'Which leagues and associations are available?',
      answer: 'Platforms include Junior A leagues and large minor hockey associations. Contact VSG for current platforms and open categories.',
    },
    {
      question: 'Do you offer multi-year agreements?',
      answer: 'Yes. VSG prioritizes multi-year partnerships with structured renewals.',
    },
    {
      question: 'How is performance reported?',
      answer: 'Sponsors receive standardized reporting on activation, visibility and reach, delivered consistently across the platform.',
    },
    {
      question: 'Can national brands take part?',
      answer: 'Yes. Platform-level programs are designed for regional and national brands that need scale and protection.',
    },
  ],
  cta: {
    title: 'Invest in Canadian Hockey with Confidence',
    subtitle: 'Discuss category availability, platform scope and partnership structure with VSG.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/what-we-do', '/hockey-sponsorship-packages', '/news/sports-sponsorship-roi'),
  service: {
    name: 'Corporate Hockey Sponsorship',
    serviceType: 'Corporate sponsorship',
    areaServed: ['Toronto', 'Ontario', 'Canada'],
    audience: 'Regional and national brands',
  },
};

export default page;
