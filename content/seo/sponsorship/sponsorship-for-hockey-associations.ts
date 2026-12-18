import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/sponsorship-for-hockey-associations',
  title: 'Sponsorship Sales for Hockey Leagues & Associations | VSG',
  description:
    'Sponsorship sales for hockey leagues and associations in Ontario: VSG packages, sells and manages your program so volunteers do not have to. Contact us.',
  h1: 'Sponsorship Sales for Hockey Associations',
  eyebrow: 'For Leagues & Associations',
  heroSubtitle: 'Larger sponsors, protected categories and less work for your volunteers.',
  intro: [
    'Sponsorship sales are one of the hardest jobs in hockey. Volunteers and staff are expected to find sponsors, set prices, write agreements, deliver what was promised and report back, often with no commercial training and very little time. The result is inconsistent pricing, overlapping sponsors and revenue that swings from season to season.',
    'Villani Sports Group takes that job off your plate. We work with Junior A leagues and large minor hockey associations to package their sponsorship into a centralized, sponsor-ready platform, then sell, contract, service and renew it on their behalf.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Sponsorship for hockey associations", description: "How VSG runs sponsorship sales for hockey associations and leagues." },
  sections: [
    {
      heading: 'Why Traditional Sponsorship Sales Break Down',
      paragraphs: [
        'Most leagues and associations know the problems well:',
      ],
      bullets: [
        'Fragmented selling: teams sell independently, so pricing, assets and sponsor value vary',
        'Category conflict: overlapping sponsors weaken exclusivity and erode value for everyone',
        'Operational strain: volunteers sell, service and report without commercial capacity',
        'Declining sponsor confidence: brands question scale, professionalism and measurable return',
      ],
    },
    {
      heading: 'How VSG Runs Your Sponsorship Sales',
      visuals: [
        {
          "type": "table",
          "title": "Who does what",
          "columns": [
            "VSG handles",
            "Your organization keeps"
          ],
          "rows": [
            [
              "Sponsorship strategy and sales",
              "Hockey operations, rules and governance"
            ],
            [
              "Pricing and category governance",
              "Scheduling, competition and discipline"
            ],
            [
              "Contracting and renewals",
              "Team, league and association branding"
            ],
            [
              "Reporting and sponsor servicing",
              "Community, member and stakeholder relationships"
            ]
          ]
        },
      ],
      paragraphs: [
        'VSG is responsible for aggregated sponsorship strategy and sales, sponsorship pricing and category governance, sponsor contracting and renewals, centralized reporting and performance review, and activation frameworks and sponsor servicing.',
        'In practice, that means your board sets the direction and approves the framework, and VSG does the selling. Sponsors deal with one professional counterpart, your volunteers stop fielding sponsorship requests, and every team benefits from the same program.',
        'Your organization keeps hockey operations, rules and governance; scheduling, competition and discipline; team, league and association branding; and community, member and stakeholder relationships. Local execution support stays with you where it makes sense.',
      ],
    },
    {
      heading: 'An Alternative to Sponsorship Sales Agencies',
      paragraphs: [
        'Many sponsorship sales agencies work on retainers or sell whatever they can. VSG is built differently. Our compensation is commission-based, with no retainers, no fixed fees and no upfront costs to the league or association. We are paid only on sponsorship value that has been contracted and collected, and in-kind value is treated conservatively.',
        'That aligns our incentives with yours. VSG succeeds only when sponsorships perform, renew and deliver value to your organization.',
        'It also means we will be selective. We would rather sell fewer, better partnerships that renew than fill every category with short-term deals that damage your value.',
      ],
      // TODO: confirm the commission-only terms (from the Solution page) are current before publishing.
    },
    {
      heading: 'Hockey Fundraising vs Corporate Sponsorship Sales',
      paragraphs: [
        'Hockey fundraising and corporate sponsorship sales are often mixed together, but they are different jobs. Fundraising raises money from families and the community through events, raffles and product sales. Corporate sponsorship sales exchange defined rights and visibility for investment from businesses.',
        'Fundraising is also personal. It relies on families giving time and money directly, and asking the same families every season can wear goodwill thin. Corporate sponsorship brings in outside investment from businesses that receive something tangible in return.',
        'Both have a place. A professional sponsorship program can reduce how much your families need to fundraise each season, and it gives your organization a more stable base to plan ice, equipment and programs.',
      ],
    },
    {
      heading: 'Who This Model Is Designed For',
      paragraphs: [
        'VSG partners with organizations that have strong central governance, meaningful scale (typically eight or more teams, or 1,000 or more registered players), a long-term value mindset, willingness to centralize commercial rights and a commitment to professional, sponsor-ready processes.',
        'If your organization is smaller, it may still fit as part of a wider platform alongside neighbouring associations. Ask us.',
        'Getting started follows four steps: an introductory discussion to confirm fit, a property and governance review, platform design to define categories, exclusivity rules and the first-year commercial framework, and finally commercial launch with founder-led sponsor outreach.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does VSG charge an upfront fee?',
      answer: 'No. VSG is commission-based, with no retainers, fixed fees or upfront costs to the league or association.',
    },
    {
      question: 'Will our teams still be able to sell sponsorships?',
      answer: 'In the VSG model, sponsorship is sold at the platform level. Teams step back from commercial selling, which protects category value for everyone.',
    },
    {
      question: 'Do we keep control of our brand and operations?',
      answer: 'Yes. Your organization keeps hockey operations, scheduling, discipline, branding and community relationships.',
    },
    {
      question: 'How big does our organization need to be?',
      answer: 'VSG typically partners with leagues or associations of eight or more teams, or 1,000 or more registered players.',
    },
    {
      question: 'How do we start?',
      answer: 'Contact VSG for an introductory discussion. We will review fit and governance before designing your platform together.',
    },
  ],
  cta: {
    title: 'Let VSG Sell Your Sponsorship',
    subtitle: 'Start with an introductory conversation about your league or association.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/what-we-do', '/news/hockey-fundraising-ideas', '/sports-marketing-agency-toronto'),
  service: {
    name: 'Sponsorship Sales for Hockey Leagues and Associations',
    serviceType: 'Sponsorship sales',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga', 'Ontario'],
    audience: 'Hockey leagues and minor hockey associations',
  },
};

export default page;
