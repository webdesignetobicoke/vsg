import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/rink-board-advertising',
  title: 'Rink Board Advertising in Toronto & Etobicoke | VSG',
  description:
    'Rink board advertising in Toronto and Etobicoke as part of a full hockey sponsorship, with category exclusivity and reporting. Contact VSG to learn more.',
  h1: 'Rink Board Advertising',
  eyebrow: 'For Advertisers',
  heroSubtitle: 'Put boards to work inside a governed, multi-rink sponsorship program.',
  intro: [
    'Rink board advertising is one of the most recognizable forms of hockey marketing. Every shift, every faceoff and every photo from the stands carries the boards in the background. For local businesses in Toronto and Etobicoke, a board can be the first step into the hockey community.',
    'On its own, though, a single board in a single arena has limits. Villani Sports Group helps brands think bigger: building rink and arena visibility into league- and association-wide sponsorship programs that add category exclusivity, activation and reporting to the placement itself.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Rink board advertising", description: "How to make rink board advertising work, and where it falls short on its own." },
  sections: [
    {
      heading: 'What Rink Board Advertising Does Well',
      paragraphs: [
        'Boards deliver repeated exposure. Families attend multiple sessions a week through a long season, and dwell time before and after ice is significant. A well-designed board becomes part of the visual memory of the rink.',
        'Boards also carry local credibility. Parents notice which businesses support their community’s hockey, and that recognition can carry more weight than a digital ad seen once.',
        'Unlike most media, a board does not compete with a phone screen for attention in the same way. When a parent looks up to follow the play, the boards are right there in their line of sight.',
      ],
    },
    {
      heading: 'Where Hockey Rink Advertising Falls Short',
      visuals: [
        {
          "type": "table",
          "title": "Arena-by-arena boards vs boards inside a VSG program",
          "columns": [
            "",
            "Arena by arena",
            "Inside a VSG program"
          ],
          "rows": [
            [
              "Pricing",
              "Varies from building to building",
              "One rate card"
            ],
            [
              "Competitors",
              "Can buy the next board over",
              "One sponsor per category"
            ],
            [
              "Reporting",
              "Little or none",
              "Standardized reporting"
            ],
            [
              "Agreements",
              "A patchwork of contracts",
              "One agreement"
            ]
          ]
        },
      ],
      paragraphs: [
        'Traditional hockey rink advertising is usually sold arena by arena or team by team. That creates three common problems for sponsors: inconsistent pricing from one building to the next, no protection from competitors on the next board over, and little or no reporting on what the placement delivered.',
        'For brands that want reach across a city or region, managing a patchwork of separate arena board advertising agreements quickly becomes more work than it is worth.',
      ],
    },
    {
      heading: 'Arena Advertising Inside a Sponsorship Program',
      paragraphs: [
        'VSG approaches arena advertising as one part of a complete sponsorship platform. Rights are standardized across participating teams and venues, categories are protected so one sponsor owns each category, and activation is governed so delivery is consistent. Sponsors receive reporting on activation, visibility and reach.',
        'Depending on the platform and the rights held by each league, association or venue, visibility can include in-arena placements alongside other assets in a package.',
      ],
      // TODO: confirm whether VSG currently sells rink boards directly, which arenas/platforms include board inventory, and who owns board rights (venue vs league). Update this section once confirmed.
    },
    {
      heading: 'Making a Rink Board Work',
      paragraphs: [
        'If boards are part of your plan, a few principles help any rink advertising earn its place:',
      ],
      bullets: [
        'Keep it simple: a logo, a short message and strong colour contrast are readable from the far end of the stands',
        'Think about the camera: boards appear in parents’ photos and videos far more often than in person',
        'Pair it with activation: a family offer or a game-night promotion gives parents a reason to act',
        'Match placements to the audience: rinks used by the age groups and families you want to reach',
      ],
    },
    {
      heading: 'Rink Advertising for Toronto and Etobicoke Businesses',
      paragraphs: [
        'Local businesses are often the first to ask about rink advertising, and for good reason. A dental office, a car dealership, a restaurant or a real estate team near the rink sees the same families week after week. Being visible where those families spend their evenings and weekends builds familiarity that is hard to buy any other way.',
        'The question is how to do it without overspending on a placement that nobody measures. Start by asking which teams and age groups use the rink, how often, and what else comes with the board. A placement that includes an activation, such as a family offer, recognition at a team event or a presence on league communications, will almost always outperform a board on its own.',
        'Larger regional brands face a different question: how to get the benefits of local rink visibility across many communities at once. That is where VSG’s platform approach is built to help, combining local presence with central contracting, category protection and one reporting standard.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I buy a single rink board through VSG?',
      answer: 'VSG focuses on league- and association-level sponsorship rather than single placements. Contact us to discuss what is available on current platforms.',
    },
    {
      question: 'Which arenas are included?',
      answer: 'That depends on the platform and the rights held by each league, association or venue. We will confirm the footprint before you commit.',
    },
    {
      question: 'Is my category protected on the boards?',
      answer: 'VSG sponsorship programs are built around one sponsor per category, governed at the league or association level.',
    },
    {
      question: 'Do you provide reporting on board placements?',
      answer: 'Every VSG program includes standardized reporting on activation, visibility and reach.',
    },
  ],
  cta: {
    title: 'Talk About Arena Visibility',
    subtitle: 'Find out how rink and arena placements fit into a VSG sponsorship program.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/hockey-advertising', '/hockey-sponsorship-etobicoke', '/hockey-sponsorship-packages'),
  service: {
    name: 'Rink Board and Arena Advertising',
    serviceType: 'Arena advertising',
    areaServed: ['Toronto', 'Etobicoke'],
    audience: 'Local and regional businesses advertising in hockey arenas',
  },
};

export default page;
