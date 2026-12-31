import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-sponsorship-packages',
  title: 'Hockey Sponsorship Packages for Brands | VSG',
  description:
    'Hockey sponsorship packages for brands in Toronto and across Canada: clear tiers, category exclusivity and standard pricing. Contact VSG to see what fits.',
  h1: 'Hockey Sponsorship Packages',
  eyebrow: 'For Sponsors',
  heroSubtitle: 'Clear tiers, protected categories and one rate card across leagues and associations.',
  intro: [
    'Most brands that look at youth and junior hockey run into the same problem: every team has its own sponsorship packages, its own prices and its own idea of what a sponsor gets. Comparing them is hard, and buying enough of them to matter is harder. Villani Sports Group was set up to fix that.',
    'VSG builds hockey sponsorship packages at the league and association level. Categories, tiers, pricing and exclusivity are defined once and applied across every participating team, so a sponsor buys one package, signs one contract and receives one standard of delivery and reporting.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey sponsorship packages", description: "How VSG builds sponsorship packages by tier, with category exclusivity and reporting." },
  sections: [
    {
      heading: 'How Our Sponsorship Packages Are Built',
      visuals: [
        {
          "type": "table",
          "title": "The building blocks of a package",
          "columns": [
            "Block",
            "What it covers"
          ],
          "rows": [
            [
              "Visibility",
              "Where the sponsor’s name and logo appear"
            ],
            [
              "Recognition",
              "Announcements, presenting credits and thank-you posts"
            ],
            [
              "Category rights",
              "Exclusive ownership of a category"
            ],
            [
              "Activation",
              "Ways to engage families directly"
            ],
            [
              "Reporting",
              "A record of what was delivered"
            ]
          ]
        },
      ],
      paragraphs: [
        'Every VSG package starts with platform and category architecture. Before anything is sold, we work with the league or association to define the sponsorship categories that exist, the tiers available in each, the rights and assets that come with each tier and the exclusivity rules that protect them.',
        'The result is a set of standardized asset bundles: consistent rights, visibility and activation opportunities across all teams and venues on the platform. Sponsors know exactly what they are buying, and leagues know exactly what they have sold.',
      ],
    },
    {
      heading: 'Corporate Sponsorship Packages by Tier',
      paragraphs: [
        'Package structures vary by platform, but most follow a tiered model. The example below is illustrative and shows how tiers typically differ. It is not a rate card, and the exact rights in each tier are set with each league or association.',
      ],
      bullets: [
        'Platform partner: the top tier, with the broadest rights across every team in the league or association and the most prominent recognition',
        'Category partner: exclusive ownership of a defined category (for example, quick-service restaurants or automotive) across the whole platform',
        'Supporting partner: a focused package for brands that want presence and community association without category ownership',
      ],
      // TODO: replace tier names with VSG’s official tier names, if different, and confirm the typical rights in each tier. No prices.
    },
    {
      heading: 'Category Exclusivity Comes Standard',
      paragraphs: [
        'Serious sponsors need assurance that a competitor will not appear on the next board or the next jersey. VSG packages are built around one sponsor per category, governed and enforced at the league or association level. That protection is a core part of what a sponsor pays for, and central governance keeps it in place for the full term.',
        'Priority sponsor categories on our platforms include quick-service restaurants and family dining, financial services, automotive, grocery and food retail, apparel and lifestyle, and telecom and technology.',
      ],
    },
    {
      heading: 'Youth Sports Sponsorship Packages That Report Back',
      paragraphs: [
        'Youth sports sponsorship packages have a reputation for being hard to measure. VSG packages include activation governance and standardized reporting, so sponsors receive consistent proof of activation, visibility and reach rather than a handful of photos at the end of the season.',
        'Reporting also makes renewals easier. When both sides can see what was delivered, conversations about the next term start from facts, and multi-year partnerships become the norm rather than the exception.',
      ],
    },
    {
      heading: 'Why Brands Choose Hockey',
      paragraphs: [
        'Hockey families are some of the most engaged consumers in Canada. Players are on the ice two to four times a week through an eight-to-nine-month season, and families spend long stretches at the rink before and after every session. The game is a trusted, brand-safe environment backed by coaches, volunteers and parents who are deeply rooted in their communities.',
        'Hockey sponsorship packages built at platform scale let a brand reach that audience across many teams and communities at once, without managing dozens of separate relationships.',
        'They also simplify the buying process inside your own company. One proposal, one contract and one set of reports are far easier to approve, budget and renew than a stack of small agreements with individual teams.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is included in a hockey sponsorship package?',
      answer: 'Each package is a standardized bundle of rights, visibility and activation opportunities, plus category protection and reporting. Exact assets are set per league or association.',
    },
    {
      question: 'Do you publish sponsorship prices?',
      answer: 'Pricing is set per platform on a single rate card. Contact VSG to discuss category availability and pricing for the platforms that fit your brand.',
    },
    {
      question: 'Can I sponsor just one team?',
      answer: 'VSG sells sponsorship at the league or association level rather than team by team, so sponsors get platform-wide reach and protection.',
    },
    {
      question: 'Is my category exclusive?',
      answer: 'Yes. Packages are built around one sponsor per category, governed at the league or association level.',
    },
    {
      question: 'How long do packages run?',
      answer: 'VSG favours multi-year partnerships with structured renewals, though term lengths are agreed with each sponsor.',
    },
  ],
  cta: {
    title: 'Check Category Availability',
    subtitle: 'Tell us about your brand and goals, and we will show you which packages and categories are open.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/what-we-do', '/news/hockey-sponsorship-package-examples', '/corporate-hockey-sponsorship'),
  service: {
    name: 'Hockey Sponsorship Packages',
    serviceType: 'Sports sponsorship packages',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga', 'Ontario', 'Canada'],
    audience: 'Brands and businesses seeking to sponsor hockey',
  },
};

export default page;
