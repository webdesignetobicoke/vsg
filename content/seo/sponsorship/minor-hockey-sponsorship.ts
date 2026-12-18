import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/minor-hockey-sponsorship',
  title: 'Minor Hockey Sponsorship in Toronto & the GTA | VSG',
  description:
    'Youth sports sponsorship that reaches GTA hockey families: minor hockey sponsorship with protected categories and clear reporting. Contact VSG to start.',
  h1: 'Minor Hockey Sponsorship',
  eyebrow: 'For Sponsors · Youth Hockey',
  heroSubtitle: 'Connect your brand with hockey families through governed, association-wide programs.',
  intro: [
    'Youth sports sponsorship lets a brand become part of family life in a way few channels can. In minor hockey, that life is busy: early practices, weekend games, tournaments, fundraisers and long hours at the rink. Parents notice who shows up for their kids, and they remember.',
    'Villani Sports Group packages minor hockey sponsorship across large associations in Toronto and the GTA. Instead of sponsoring one team at a time, brands sponsor at the association level, with categories, pricing and exclusivity set once and delivered consistently across every team.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Minor hockey sponsorship", description: "How association-wide minor hockey sponsorship works for brands and families." },
  sections: [
    {
      heading: 'Why Youth Sports Sponsorship in Hockey Works',
      paragraphs: [
        'Minor hockey combines frequency, dwell time and trust. Players are typically on the ice two to four times a week through an eight-to-nine-month season, which adds up to more than 50 million player ice sessions a year across Canada. Each one brings a family to the rink.',
        'It is also a brand-safe, community-rooted environment. Coaches, bench staff and volunteers carry deep local credibility, and parents trust the organizations their children play for. Youth hockey sponsorship borrows some of that trust, provided it is delivered with care.',
      ],
    },
    {
      heading: 'Minor Hockey Sponsorship Built at the Association Level',
      paragraphs: [
        'Most minor hockey sponsorship is still sold team by team, by volunteers, at inconsistent prices. That makes it hard for brands to commit and leaves associations with unpredictable revenue. VSG changes the model.',
      ],
      bullets: [
        'Sponsorship categories are defined for the whole association, not team by team',
        'One sponsor per category, governed and enforced centrally',
        'Standard asset bundles so every team delivers the same value',
        'Centralized contracting and one point of contact',
        'Standardized reporting so sponsors can see results',
      ],
    },
    {
      heading: 'Youth Hockey Team Sponsorship vs Association Programs',
      visuals: [
        {
          "type": "table",
          "title": "One team vs an association-wide program",
          "columns": [
            "",
            "One team",
            "Association-wide program"
          ],
          "rows": [
            [
              "Reach",
              "One roster",
              "Dozens of teams and hundreds of families"
            ],
            [
              "Relationships to manage",
              "One per team",
              "One"
            ],
            [
              "Activation",
              "A single roster",
              "Every team in the association"
            ],
            [
              "Who sells",
              "Team volunteers",
              "A central program, not volunteers"
            ]
          ]
        },
      ],
      paragraphs: [
        'Youth hockey team sponsorship still has its place, especially for small local businesses with a personal connection to a team. But for brands that want reach across a community, an association-wide program offers far more for the same effort: dozens of teams, hundreds of families and a single relationship to manage.',
        'There is also more room for meaningful activation at association scale. A family offer, a community event or a player-development initiative can reach every team in the association, rather than a single roster.',
        'Associations benefit too. A professional sponsorship program means volunteers no longer have to cold-call local businesses each fall, and multi-year agreements make it easier to plan budgets for ice, equipment and player development.',
      ],
    },
    {
      heading: 'Corporate Sponsorship for Youth Sports Teams, Responsibly',
      paragraphs: [
        'Corporate sponsorship for youth sports teams carries extra responsibility. Activations need to respect families and children, fit the culture of each association and support the game rather than distract from it. VSG governs activation standards for every platform so sponsors and associations agree on what is appropriate before the season begins.',
        'Hockey organizations keep full control of hockey operations, scheduling, branding and community relationships. VSG manages the commercial side only.',
        'Done well, sponsorship gives something back to the game. Revenue from a governed program can help associations keep registration affordable, invest in coaching and support families who need help with the cost of hockey.',
      ],
    },
    {
      heading: 'Youth Sponsorship Opportunities in the GTA',
      paragraphs: [
        'VSG is based in Etobicoke and works with minor hockey associations in Toronto and the surrounding area. Youth sponsorship opportunities vary by association and category, and some categories may already be taken on a given platform.',
        'The quickest way to find out what is open is to talk to us. We will share current availability, the footprint of each platform and the tiers that suit your goals.',
        'Timing helps too. Sponsorship conversations go most smoothly well before tryouts and registration, when associations are planning the season and there is time to build activation into the calendar.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is minor hockey sponsorship?',
      answer: 'It is a partnership in which a business supports a minor hockey team or association in return for recognition, visibility and community association.',
    },
    {
      question: 'Which categories are a good fit for youth hockey?',
      answer: 'Priority categories include family dining, financial services, automotive, grocery, apparel and lifestyle, and telecom and technology.',
    },
    {
      question: 'How do you protect families and players?',
      answer: 'VSG governs activation standards for every platform so sponsorship stays family-appropriate and supports the game.',
    },
    {
      question: 'Do associations lose control of their brand?',
      answer: 'No. Associations keep their hockey operations, branding and community relationships. VSG handles the commercial program.',
    },
    {
      question: 'How do I find out what is available?',
      answer: 'Contact VSG. We will share open categories, platform footprints and recommended tiers.',
    },
  ],
  cta: {
    title: 'Support Minor Hockey, Reach Families',
    subtitle: 'Ask about open categories across GTA minor hockey associations.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/sponsor-a-hockey-team', '/hockey-sponsorship-toronto', '/news/minor-hockey-canada-stats'),
  service: {
    name: 'Minor Hockey Sponsorship',
    serviceType: 'Youth sports sponsorship',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga'],
    audience: 'Brands seeking to sponsor youth and minor hockey',
  },
};

export default page;
