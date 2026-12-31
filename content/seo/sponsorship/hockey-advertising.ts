import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-advertising',
  title: 'Hockey Advertising in Toronto & the GTA | VSG',
  description:
    'Hockey advertising in Toronto and the GTA that reaches players, parents and coaches across many rinks through one partner. Contact VSG to plan a campaign.',
  h1: 'Hockey Advertising in Toronto',
  eyebrow: 'For Advertisers',
  heroSubtitle: 'Reach GTA hockey families where they spend their week: at the rink.',
  intro: [
    'Hockey advertising works because hockey families keep coming back. A competitive player in Toronto can be at the rink several times a week from September to spring, and a parent is usually there too: in the stands, in the lobby, in the parking lot. Few audiences offer that kind of repeated, in-person attention.',
    'Villani Sports Group helps brands turn that attention into structured advertising and sponsorship across hockey leagues and associations in Toronto and the GTA. Instead of buying space team by team, you work with one partner, under one contract, with one standard of delivery.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey advertising in the GTA", description: "How brands reach hockey families through arena advertising and sponsorship." },
  sections: [
    {
      heading: 'Who You Reach with Hockey Advertising',
      paragraphs: [
        'The hockey audience is wider than the players on the ice. It includes the parents who drive them, the siblings who tag along, the coaches and bench staff who run teams, and the volunteers who keep associations going. Across Canada there are roughly 600,000 registered players and more than 230,000 registered team personnel, supported by tens of thousands of volunteers.',
        'Hockey families are also active, needs-based consumers. Equipment, food on the go, travel, vehicles, financial products and connectivity are all part of a hockey season, which is why so many consumer categories find a natural fit.',
      ],
    },
    {
      heading: 'Sports Arena Advertising, Done at Scale',
      paragraphs: [
        'Rinks are year-round community hubs, with more than 3,000 across Canada. Sports arena advertising puts your brand in a place where families spend long stretches of dwell time before and after every session. The challenge has always been scale: one arena or one team is rarely enough to justify a serious campaign.',
        'VSG solves that by aggregating leagues and associations into platforms. Your advertising and sponsorship rights are standardized across participating teams and venues, so your brand shows up consistently wherever those teams play.',
      ],
      // TODO: confirm which in-arena and digital assets VSG can sell on current platforms (e.g. boards, banners, game-night activations, social media, newsletters).
    },
    {
      heading: 'Advertising vs Sponsorship',
      visuals: [
        {
          "type": "table",
          "title": "Advertising vs sponsorship",
          "columns": [
            "",
            "Advertising",
            "Sponsorship"
          ],
          "rows": [
            [
              "What you buy",
              "Space",
              "Association"
            ],
            [
              "What it builds",
              "Awareness",
              "Trust with parents"
            ],
            [
              "How long it shows up",
              "Where and when the placement runs",
              "All season, as part of the community"
            ]
          ],
          "note": "VSG packages combine both: visibility, category exclusivity and activation, with standardized reporting."
        },
      ],
      paragraphs: [
        'Traditional advertising buys space. Sponsorship buys association. The most effective hockey programs combine the two: visible placements that build awareness, plus a recognized role in the community that builds trust with parents.',
        'VSG packages are designed to deliver both. Each package combines visibility with category exclusivity and activation opportunities, and every program is backed by standardized reporting so you can see what was delivered.',
        'Parents can tell the difference between a logo that appears once and a brand that shows up for their kids all season. The second earns goodwill that carries into the next purchase decision, which is the real return on hockey advertising.',
      ],
    },
    {
      heading: 'Planning a Hockey Advertising Campaign in the GTA',
      paragraphs: [
        'Good campaigns start with a clear goal. Are you trying to drive store visits from families near certain rinks, build awareness across the city, or recruit customers in a new category? The answer shapes which platforms, which assets and which tiers make sense.',
      ],
      bullets: [
        'Define the audience: players, parents, coaches or the whole hockey community',
        'Choose the footprint: a local association, a group of Toronto associations or a province-wide Junior A platform',
        'Secure the category so competitors cannot buy in alongside you',
        'Plan activation around the hockey calendar, from tryouts to playoffs',
        'Agree on reporting up front so success is measured the same way all season',
      ],
    },
    {
      heading: 'Why Toronto Is a Strong Hockey Market',
      paragraphs: [
        'The GTA has one of the largest concentrations of minor hockey players and rinks in the country, and hockey runs through the calendar of thousands of families. Weeknight practices, weekend games, tournaments and tryouts mean the same households are at the rink again and again across the season.',
        'Spending follows that commitment. Across Canada, families spend an average of $1,000 to $1,500 per player each year, and annual equipment and apparel spend is estimated at $600 million to $900 million or more. Brands that become part of that routine earn a place in household decisions that go well beyond hockey.',
      ],
      // TODO: if you want a GTA-specific stat (e.g. number of GTHL players or Toronto rinks), add a verified figure and source.
    },
  ],
  faqs: [
    {
      question: 'What kinds of brands advertise in hockey?',
      answer: 'Priority categories include quick-service restaurants and family dining, financial services, automotive, grocery, apparel and lifestyle, and telecom and technology.',
    },
    {
      question: 'Can I advertise at one arena only?',
      answer: 'VSG sells at the league or association level, so your brand appears across participating teams and venues rather than at a single rink.',
    },
    {
      question: 'Is hockey advertising brand-safe?',
      answer: 'Minor and junior hockey is a family environment with deep community trust. VSG governs activation standards to keep it that way.',
    },
    {
      question: 'How do I measure results?',
      answer: 'Every VSG program includes standardized reporting on activation, visibility and reach, agreed before the season begins.',
    },
  ],
  cta: {
    title: 'Plan Your Hockey Campaign',
    subtitle: 'Tell us who you want to reach, and we will show you where hockey fits.',
    buttonLabel: 'Start the Conversation',
    buttonHref: '/contact',
  },
  related: related('/contact', '/rink-board-advertising', '/hockey-sponsorship-packages', '/hockey-sponsorship-toronto'),
  service: {
    name: 'Hockey Advertising',
    serviceType: 'Sports advertising and sponsorship',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga'],
    audience: 'Brands and businesses advertising to hockey families',
  },
};

export default page;
