import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/junior-a-hockey-sponsorship',
  title: 'Junior A Hockey Sponsorship in Ontario | VSG',
  description:
    'Junior A hockey sponsorship in Ontario through one partner: league-wide reach, category exclusivity and reporting. Contact VSG about open categories today.',
  h1: 'Junior A Hockey Sponsorship',
  eyebrow: 'For Sponsors · Junior Hockey',
  heroSubtitle: 'League-wide sponsorship across Ontario Junior A hockey, sold and managed centrally.',
  intro: [
    'Junior A hockey sponsorship offers something rare: committed local fan bases in communities across Ontario, players on the path to university and professional hockey, and game nights that bring families, alumni and businesses together. For brands, it is a way to become part of the fabric of dozens of communities at once.',
    'Villani Sports Group packages Junior A sponsorship at the league level. Instead of approaching teams one by one, sponsors buy into a platform with defined categories, standard pricing and consistent delivery across every participating team.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Junior A hockey sponsorship", description: "How league-wide Junior A sponsorship works with VSG." },
  sections: [
    {
      heading: 'Why Junior A Hockey Sponsorship Stands Out',
      paragraphs: [
        'Junior A hockey sits at an appealing point in the game. It is competitive, community-focused and close to fans, with teams that often anchor the sporting life of their towns and cities. Players are local heroes for younger kids in minor hockey, which extends a sponsor’s reach into the families that follow them.',
        'Because Junior A teams are spread across the province, a league-wide program gives a brand presence in many markets through one agreement, with the local credibility of each club intact.',
        'Game nights are social events. Fans arrive early, stay for the whole evening and often come back every week. Many are season-ticket holders, billet families, local business owners and former players, an audience that is loyal, engaged and closely tied to the community around the rink.',
      ],
    },
    {
      heading: 'Junior Hockey Sponsorship, Centralized',
      paragraphs: [
        'Traditionally, junior hockey sponsorship has been sold by individual teams, with each club setting its own prices and assets. That makes province-wide programs hard to assemble and harder to measure. VSG’s model moves sponsorship to the league level.',
      ],
      bullets: [
        'Sponsorship categories defined across the whole league',
        'One sponsor per category, protected and enforced centrally',
        'Standardized assets so every team delivers comparable value',
        'One rate card, one contract structure and one point of contact',
        'Consistent reporting on activation, visibility and reach',
      ],
    },
    {
      heading: 'Our Work in Ontario Junior Hockey',
      paragraphs: [
        'In 2026, the Greater Ontario Hockey League (GOHL) announced a partnership with Villani Sports Group to help expand its sponsorships and commercial partnerships. That partnership is an example of the league-level model in action: one commercial authority working across member teams.',
        'The VSG team knows junior hockey from the inside, from playing in Canadian junior leagues to commercial partnership work with the Canadian Hockey League, the Ontario Hockey League and the Memorial Cup.',
      ],
      // TODO: confirm how to describe the GOHL (league tier/classification) and list any other junior leagues VSG currently represents.
    },
    {
      heading: 'What Junior A Leagues Keep',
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
        'Centralizing sponsorship does not mean handing over the league. Leagues and teams keep hockey operations, rules, scheduling, discipline, branding and identity, as well as their community, member and stakeholder relationships. VSG manages sponsorship strategy, pricing, category governance, contracting, renewals and reporting.',
        'For teams, the benefit is focus. General managers and volunteers can concentrate on recruiting, player development and the fan experience, while the league’s sponsorship program is sold and serviced professionally.',
        'That division of roles is good for sponsors too. It means a clear commercial counterpart, while each team stays authentic to its community, which is exactly what makes junior hockey valuable to a brand in the first place.',
      ],
    },
    {
      heading: 'Activation Around the Junior A Season',
      paragraphs: [
        'The junior hockey calendar creates natural moments for sponsors: the start of the season, rivalry games, holiday events, the trade deadline, playoffs and award nights. A league-level partnership lets a sponsor plan activation around those moments across every team, rather than negotiating them club by club, and to measure them the same way everywhere.',
        'VSG governs activation standards and coordinates delivery so the experience is consistent from one market to the next.',
        'Digital channels extend those moments beyond the arena. Junior A teams communicate with fans throughout the week, and a league-level partnership makes it possible to coordinate that presence across teams instead of leaving each club to improvise.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is Junior A hockey?',
      answer: 'Junior A is a high level of junior hockey for players aged roughly 16 to 21, below major junior. In Canada it is a common route to university hockey.',
    },
    {
      question: 'Can I sponsor one Junior A team through VSG?',
      answer: 'VSG sells sponsorship at the league level so sponsors receive league-wide reach and category protection.',
    },
    {
      question: 'Which Junior A leagues does VSG work with?',
      answer: 'Contact VSG for current leagues, footprints and open categories.',
    },
    {
      question: 'How are results reported?',
      answer: 'Sponsors receive standardized reporting on activation, visibility and reach across all participating teams.',
    },
  ],
  cta: {
    title: 'Sponsor Junior A Hockey Across Ontario',
    subtitle: 'Ask about open categories and league footprints.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/news/junior-a-hockey-ontario', '/corporate-hockey-sponsorship', '/hockey-sponsorship-packages'),
  service: {
    name: 'Junior A Hockey Sponsorship',
    serviceType: 'Junior hockey sponsorship',
    areaServed: ['Ontario', 'Toronto'],
    audience: 'Brands seeking to sponsor Junior A hockey',
  },
};

export default page;
