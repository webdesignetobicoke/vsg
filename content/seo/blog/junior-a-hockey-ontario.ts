import type { ArticleContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

// TODO: verify every league name, team count, age rule and championship detail in this article
// against current sources (Hockey Canada, the CJHL, the OHA and each league’s website) before publishing.
// Ontario junior hockey has been restructured recently, so details can change season to season.

const article: ArticleContent = {
  path: '/news/junior-a-hockey-ontario',
  title: 'Junior A Hockey in Ontario: Leagues Explained | VSG',
  description:
    'Junior A hockey in Ontario explained for parents and sponsors: the leagues, how it fits between minor and major junior, and the path to college hockey.',
  h1: 'Junior A Hockey in Ontario Explained',
  datePublished: '2026-12-18',
  summary:
    'Junior A hockey is one of the most important levels in Canadian hockey, and one of the least understood. Here is how Ontario Junior A hockey is organized, who plays it and why it matters to families and sponsors.',
  intro: [
    'Junior A hockey sits in the middle of the Canadian hockey pathway. It is a step above Junior B and minor hockey, and a step below major junior leagues such as the Ontario Hockey League. For many players, it is the route to NCAA or U SPORTS university hockey. For many communities, it is the best hockey they can watch live, every week, in their own arena.',
    'Ontario has more junior hockey than any other province, which also makes it the most confusing. This guide explains the leagues, the age rules, how ontario junior a hockey fits into the wider system and what it offers to fans, families and sponsors.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Junior A hockey in Ontario", description: "How Junior A hockey works in Ontario: the pathway, the leagues and why it matters to communities." },
  sections: [
    {
      heading: 'Where Junior A Hockey Fits in the Pathway',
      visuals: [
        {
          "type": "table",
          "title": "Canada’s junior hockey tiers",
          "columns": [
            "Tier",
            "Examples",
            "Typical ages"
          ],
          "rows": [
            [
              "Major junior",
              "Canadian Hockey League, including the OHL",
              "16–20"
            ],
            [
              "Junior A",
              "Leagues in the Canadian Junior Hockey League, such as the OJHL",
              "16–20"
            ],
            [
              "Junior B and lower",
              "Local, development-focused leagues",
              "16–20"
            ]
          ],
          "note": "Ages are general and measured by birth year; some players start at 15 under special rules. TODO: verify current age rules."
        },
      ],
      paragraphs: [
        'After U18 minor hockey, players who want to keep playing competitively typically move into junior hockey. Canada’s junior system has several tiers.',
      ],
      bullets: [
        'Major junior: the Canadian Hockey League, which includes the Ontario Hockey League (OHL), the top development level before professional hockey',
        'Junior A: the next tier, governed through Hockey Canada and its regional branches, with most leagues belonging to the Canadian Junior Hockey League (CJHL)',
        'Junior B and lower tiers: more local, development-focused leagues',
      ],
      subsections: [
        {
          heading: 'Age rules',
          paragraphs: [
            'Junior hockey is generally open to players aged 16 to 20, with age measured by birth year. Some players start at 15 under special rules. Junior A rosters usually mix younger players hoping to move up with older players chasing university scholarships.',
          ],
          // TODO: verify the current age eligibility rules for Junior A in Ontario.
        },
      ],
    },
    {
      heading: 'Junior A Hockey Ontario: The Leagues',
      visuals: [
        {
          "type": "table",
          "title": "Ontario’s Junior A leagues",
          "columns": [
            "League",
            "Region"
          ],
          "rows": [
            [
              "Ontario Junior Hockey League (OJHL)",
              "Greater Toronto Area and central Ontario"
            ],
            [
              "Northern Ontario Junior Hockey League (NOJHL)",
              "Northern Ontario"
            ],
            [
              "Central Canada Hockey League (CCHL)",
              "Eastern Ontario, including Ottawa"
            ],
            [
              "Superior International Junior Hockey League (SIJHL)",
              "Northwestern Ontario"
            ]
          ]
        },
      ],
      paragraphs: [
        'Because Ontario is so large, junior a hockey ontario is split across several regional leagues, each with its own governing branch.',
      ],
      bullets: [
        'Ontario Junior Hockey League (OJHL): based in the Greater Toronto Area and central Ontario, operating under the Ontario Hockey Association',
        'Northern Ontario Junior Hockey League (NOJHL): serving northern Ontario communities',
        'Central Canada Hockey League (CCHL): based in eastern Ontario, including the Ottawa area',
        'Superior International Junior Hockey League (SIJHL): serving northwestern Ontario',
      ],
      subsections: [
        {
          heading: 'A changing landscape',
          paragraphs: [
            'The OJHL is the league most Toronto families will know best, with teams spread across the GTA and beyond. Its games are a common next step for players coming out of GTHL and other AAA programs.',
            'Ontario’s junior system has seen significant change in recent years, including a review of junior hockey in the province and changes in how some leagues align with the OHL. The league formerly known as the Greater Ontario Junior Hockey League has rebranded as the Greater Ontario Hockey League (GOHL) and strengthened its alignment with the OHL as a development league.',
            'Each league runs its own regular season, usually from September into the winter, followed by playoffs in the spring. League champions advance to regional competition, and the winners of those events earn a place at the Centennial Cup.',
        'Families and sponsors should check each league’s current status, as classifications and structures can shift from one season to the next.',
          ],
          // TODO: confirm how the GOHL is currently classified (and whether to describe it as Junior A) before publishing.
        },
      ],
    },
    {
      heading: 'What Junior A Hockey Offers Players',
      paragraphs: [
        'Junior A is also where many players first experience hockey as a near full-time commitment. A typical week can include several practices, off-ice training, video sessions and two or three games, all fitted around school or work. Teams expect players to manage that schedule like young professionals.',
        'Junior A is a demanding level. Teams practise and play frequently, travel within their league, and compete for a provincial or regional title that can lead to the Centennial Cup, the national Junior A championship.',
        'For players, Junior A can offer:',
      ],
      bullets: [
        'A pathway to NCAA and U SPORTS university hockey',
        'High-level coaching, video and strength and conditioning',
        'Exposure to scouts from colleges and higher junior levels',
        'Experience living away from home with a billet family, for some players',
      ],
      subsections: [
        {
          heading: 'Is Junior A right for your child?',
          paragraphs: [
            'Moving from U18 to Junior A is a big jump. Players are competing against athletes up to four years older, the pace is faster and the physical demands are greater. Many players spend a season in a lower tier or with a U18 team before they are ready, and that is a normal part of development.',
            'Parents of U15 to U18 players should think about academics, development and lifestyle, not just the level. Many Junior A players balance school, training and travel. Talk to coaches, visit several games and ask former players and their parents about their experience before deciding.',
          ],
        },
      ],
    },
    {
      heading: 'Why Junior A Matters to Communities',
      paragraphs: [
        'Junior A teams are often the heart of their towns. Game nights bring together families, minor hockey players, alumni, billet families and local businesses. Players visit schools and minor hockey practices, and younger players look up to them.',
        'Billet families are a big part of that story. Many Junior A players move away from home to play, and local families host them through the season. Those households become some of a team’s most loyal supporters, and the relationships often last long after a player moves on.',
        'Game nights are also affordable entertainment. Tickets typically cost a fraction of professional hockey, arenas are close to home, and fans sit near the ice. For young players in minor hockey, watching Junior A is a chance to see the next level up close and imagine themselves there.',
        'That community role is part of what makes Junior A valuable to sponsors. A Junior A team offers an engaged, loyal fan base and a strong local identity. A league-wide program can offer that across many communities at once.',
      ],
    },
    {
      heading: 'Junior A Hockey Sponsorship',
      paragraphs: [
        'For a brand, Junior A combines local credibility with regional reach. A team’s fan base is deeply local, but a league spans many communities, which lets a sponsor appear local everywhere it operates.',
        'Traditionally, Junior A sponsorship has been sold team by team, with each club setting its own prices and assets. That makes it hard for regional and national brands to build a province-wide program.',
        'Centralizing also helps the league itself. Pricing becomes consistent, categories stop overlapping between teams, and sponsorship revenue becomes more predictable from season to season.',
        'Villani Sports Group works with Junior A leagues to centralize sponsorship at the league level, with defined categories, category exclusivity, standardized assets and consistent reporting. In 2026, the GOHL announced a partnership with VSG to help expand its sponsorships and commercial partnerships. Leagues keep hockey operations, branding and community relationships, while VSG handles the commercial side.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the difference between Junior A and the OHL?',
      answer: 'The OHL is major junior, part of the Canadian Hockey League. Junior A is the next tier down and a common route to university hockey.',
    },
    {
      question: 'How old are Junior A players?',
      answer: 'Junior hockey is generally for players aged 16 to 20, measured by birth year, with some exceptions for younger players.',
    },
    {
      question: 'Which Junior A league is in Toronto?',
      answer: 'The Ontario Junior Hockey League (OJHL) is the Junior A league based in the Greater Toronto Area and central Ontario.',
    },
    {
      question: 'What is the Centennial Cup?',
      answer: 'The Centennial Cup is Canada’s national Junior A championship.',
    },
    {
      question: 'Can businesses sponsor Junior A hockey?',
      answer: 'Yes. VSG offers league-level Junior A sponsorship with category exclusivity and reporting.',
    },
  ],
  cta: {
    title: 'Sponsor Junior A Hockey',
    subtitle: 'Talk to VSG about league-wide sponsorship across Ontario.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/junior-a-hockey-sponsorship', '/corporate-hockey-sponsorship', '/news/minor-hockey-canada-stats', '/contact'),
};

export default article;
