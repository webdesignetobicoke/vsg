import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/sports-marketing-agency-toronto',
  title: 'Sports Marketing & Sponsorship Agency in Toronto | VSG',
  description:
    'Villani Sports Group is a Toronto sports marketing agency focused on hockey sponsorship for brands, leagues and associations. Contact us to start talking.',
  h1: 'Sports Marketing Agency in Toronto',
  eyebrow: 'About VSG',
  heroSubtitle: 'A specialist hockey sponsorship agency, based in Etobicoke and built for scale.',
  intro: [
    'Most sports marketing agencies cover everything: pro teams, events, athletes, content and media. Villani Sports Group does one thing. We are a Toronto-based sports marketing agency focused entirely on hockey sponsorship, connecting brands with Junior A leagues and large minor hockey associations through centralized, sponsor-ready platforms.',
    'That focus shapes everything we do. We work on both sides of the deal, helping hockey organizations package and sell their sponsorship, and helping brands invest in hockey with the protection, consistency and reporting they expect from any serious partnership.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Sports marketing agency in Toronto", description: "How VSG works with hockey organizations and brands across the GTA." },
  sections: [
    {
      heading: 'A Sports Marketing Agency Built for Hockey',
      paragraphs: [
        'Hockey has a structure most agencies never see up close: volunteer boards, association governance, competitive tiers, rink schedules and a calendar that runs from tryouts to playoffs. Understanding that structure is the difference between a sponsorship that works and one that frustrates everyone involved.',
        'VSG is led by people who combine large-scale commercial partnership experience, including national sales leadership at a major consumer brand, with lifelong involvement in Canadian hockey, from playing junior hockey to coaching minor hockey today.',
      ],
    },
    {
      heading: 'Our Sponsorship Marketing Services',
      paragraphs: [
        'Our sponsorship marketing work is organized into five integrated services designed to operate as one platform.',
      ],
      bullets: [
        'Aggregated sponsorship strategy and sales: multi-property platforms built around how sponsors actually buy',
        'Platform and category architecture: standardized categories, pricing, tiers and category exclusivity',
        'Centralized sales and contracting: outreach, negotiation, contracting and renewal strategy',
        'Activation governance and reporting: consistent delivery and reporting that builds sponsor confidence',
        'Renewal and platform expansion: multi-year partnerships that grow as the platform grows',
      ],
    },
    {
      heading: 'How We Differ from Other Sponsorship Agencies',
      paragraphs: [
        'Many sports sponsorship agencies represent a single property or act as brokers between brands and teams. VSG builds the platform itself. We aggregate leagues and associations so brands buy at scale, and we govern the program so value is protected over time.',
        'Our compensation model reflects that. VSG works on a commission basis, with no retainers, fixed fees or upfront costs to the league or association, and is paid only on sponsorship value that has been contracted and collected. We succeed when sponsorships perform and renew.',
        // TODO: confirm the commission-only model (from the Solution page) is still current before publishing.
        'We are also disciplined about what we do not do. There is no team-level selling, no one-off short-term deals, no category overlap and no disruption to hockey operations. Expansion follows proof, not pressure.',
      ],
    },
    {
      heading: 'Hockey Marketing for Two Audiences',
      paragraphs: [
        'For brands, hockey marketing through VSG means reaching players, parents, coaches and volunteers across many teams through one partner, with category protection and measurable delivery.',
        'For leagues and associations, it means professional sponsorship sales without adding work for volunteers. VSG handles strategy, pricing, contracting, servicing and reporting, while the organization keeps full control of hockey operations, branding and community relationships.',
      ],
    },
    {
      heading: 'Based in Etobicoke, Working Across the GTA',
      paragraphs: [
        'VSG is based in Etobicoke and serves Toronto and the GTA, with platforms designed to scale across Ontario and Canada. Being local matters in hockey. We know the rinks, the associations and the families, and we see the game every week.',
        'We also run Morning Skate, an early-morning development program for competitive U10–U13 players at Canlan Etobicoke. It keeps us close to the families our sponsors want to reach.',
      ],
    },
    {
      heading: 'What Working with VSG Looks Like',
      visuals: [
        {
          "type": "steps",
          "title": "For hockey organizations",
          "steps": [
            {
              "title": "Introductory discussion",
              "text": "Confirm fit."
            },
            {
              "title": "Review",
              "text": "Your structure, commercial authority and platform scope."
            },
            {
              "title": "Design",
              "text": "Sponsorship categories, exclusivity rules and a first-year commercial framework."
            },
            {
              "title": "Formalize",
              "text": "Sign the partnership."
            },
            {
              "title": "Outreach",
              "text": "Founder-led outreach to sponsors begins."
            }
          ]
        },
      ],
      paragraphs: [
        'For a hockey organization, the process starts with an introductory discussion to confirm fit, followed by a review of your structure, commercial authority and platform scope. Together we design your sponsorship categories, exclusivity rules and first-year commercial framework, then formalize the partnership and begin founder-led outreach to sponsors.',
        'For a brand, it starts with your goals. We listen first, then recommend the platforms, categories and tiers that fit, and walk you through rights, activation and reporting before anything is signed.',
        'Either way, you deal with the same small, senior team from the first conversation to the renewal.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is VSG a full-service sports marketing agency?',
      answer: 'No. VSG specializes in hockey sponsorship: strategy, packaging, sales, activation governance, reporting and renewals.',
    },
    {
      question: 'Do you work with brands or with leagues?',
      answer: 'Both. We build sponsorship platforms with leagues and associations and sell them to regional and national brands.',
    },
    {
      question: 'Where is VSG located?',
      answer: 'VSG is based in Etobicoke, Toronto, and serves Toronto, the GTA and partners across Ontario.',
    },
    {
      question: 'Who will we work with at VSG?',
      answer: 'A small, senior team with large-scale commercial partnership experience and lifelong involvement in Canadian hockey, from the first conversation to the renewal.',
    },
  ],
  cta: {
    title: 'Work with a Hockey Specialist',
    subtitle: 'Whether you are a brand or a hockey organization, start with a conversation.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/what-we-do', '/corporate-hockey-sponsorship', '/sponsorship-for-hockey-associations'),
  service: {
    name: 'Sports Marketing and Sponsorship Agency',
    serviceType: 'Sports sponsorship agency',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga', 'Ontario'],
    audience: 'Brands, hockey leagues and hockey associations',
  },
};

export default page;
