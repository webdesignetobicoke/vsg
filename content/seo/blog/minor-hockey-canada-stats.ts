import type { ArticleContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

// TODO: verify every figure in this article against a current source before publishing
// (e.g. the Hockey Canada annual report and player registration release, the GTHL annual report).
// The headline figures below are the same ones used on the VSG home page.

const article: ArticleContent = {
  path: '/news/minor-hockey-canada-stats',
  title: 'Minor Hockey in Canada: Players, Rinks & Spending | VSG',
  description:
    'Minor hockey in Canada by the numbers: registered players, rinks, ice sessions and family spending, and what it means for sponsors. Read the breakdown.',
  h1: 'Minor Hockey in Canada by the Numbers',
  datePublished: '2026-12-18',
  summary:
    'Minor hockey is one of the largest organized youth activities in Canada. Here is a look at the numbers behind it, from players and rinks to ice time and family spending, and what they mean for families, associations and sponsors.',
  intro: [
    'Minor hockey is woven into Canadian life. For hundreds of thousands of families, the season shapes the weekly calendar from early fall to spring: practices before school, games on weekends, tournaments in other towns and long evenings at the rink. Few youth activities ask so much of families, and few create such a committed community in return.',
    'This article pulls together the key numbers behind minor hockey in Canada: how many people play and volunteer, how often they are at the rink, how much families spend, and why those figures matter to anyone thinking about the business side of the game, including sponsors. Figures are rounded and some are estimates; where a number is approximate, we say so.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Minor hockey in Canada by the numbers", description: "A short walk through the numbers behind minor hockey in Canada: players, rinks, ice time and family spending." },
  sections: [
    {
      heading: 'How Many People Play Minor Hockey in Canada?',
      visuals: [
        {
          "type": "bar",
          "title": "Registered players and team personnel in Canada",
          "caption": "Approximate people registered with Hockey Canada",
          "source": "Figures as used on the VSG home page. TODO: verify against Hockey Canada’s latest registration report before publishing.",
          "data": [
            {
              "label": "Registered players",
              "value": 600000,
              "display": "~600,000"
            },
            {
              "label": "Coaches and bench staff",
              "value": 230000,
              "display": "230,000+"
            }
          ]
        },
      ],
      paragraphs: [
        'Hockey Canada and its member branches register roughly 600,000 players nationwide across all levels and age groups. Most of them are minor hockey players, from introductory programs for young children to U18. Hockey Canada has reported several consecutive seasons of registration growth in recent years, with female hockey a notable driver.',
        'Behind the players stands a much larger group. More than 230,000 coaches and bench staff are registered as team personnel, and tens of thousands of volunteers run associations, organize tournaments, manage teams and keep score. Add parents, siblings and grandparents, and the hockey community reaches well into the millions.',
      ],
      subsections: [
        {
          heading: 'The growth of girls hockey',
          paragraphs: [
            'Female hockey has been one of the fastest-growing parts of the game. Girls-only associations and programs have expanded across Ontario, and many families now have both sons and daughters in hockey, which deepens their commitment to the rink and the community around it.',
          ],
          // TODO: add a verified female registration figure from Hockey Canada if you want a number here.
        },
        {
          heading: 'The volunteer backbone',
          paragraphs: [
            'Minor hockey depends on volunteers. Coaches, trainers, managers, convenors, board members and tournament organizers give thousands of hours each season. Many of them are parents who start volunteering when their child joins and stay involved for years. That volunteer culture is one reason the game carries so much trust in local communities.',
          ],
        },
      ],
      // TODO: verify the ~600,000 players and 230,000+ team personnel figures, and the "consecutive seasons of growth" claim, against Hockey Canada’s latest registration report.
    },
    {
      heading: 'How Often Families Are at the Rink',
      visuals: [
        {
          "type": "stats",
          "title": "Time at the rink",
          "stats": [
            {
              "value": "2–4",
              "label": "ice sessions per player per week"
            },
            {
              "value": "8–9",
              "label": "months in a typical season"
            },
            {
              "value": "50M+",
              "label": "player ice sessions a year in Canada"
            },
            {
              "value": "3,000+",
              "label": "indoor rinks across Canada"
            }
          ],
          "source": "Figures as used on the VSG home page. TODO: verify against Hockey Canada’s latest registration report before publishing."
        },
      ],
      paragraphs: [
        'What sets minor hockey apart is frequency. A typical player is on the ice two to four times a week through a season that runs eight to nine months. Across the country, that adds up to more than 50 million player ice sessions a year.',
        'Each of those sessions brings a family to the rink. Parents drive, wait, watch and chat with other parents. Dwell time before and after ice is long, and families often visit the same rink several times in one week. For many households, the rink is as familiar as the grocery store, and far more of a social space.',
      ],
      subsections: [
        {
          heading: 'Rinks as community hubs',
          paragraphs: [
            'Canada has more than 3,000 indoor rinks, many of them run by municipalities and used year-round for hockey, figure skating, ringette, public skating and summer programs. In smaller communities, the arena is often the main gathering place.',
          ],
          // TODO: verify the 3,000+ rinks figure and add a source.
        },
      ],
    },
    {
      heading: 'What Families Spend on Minor Hockey',
      visuals: [
        {
          "type": "stats",
          "title": "Family spending",
          "stats": [
            {
              "value": "$1,000–$1,500",
              "label": "average spend per player per year"
            },
            {
              "value": "$600M–$900M+",
              "label": "spent on hockey equipment and apparel each year"
            }
          ],
          "source": "Commonly cited estimates. TODO: verify and add sources before publishing."
        },
      ],
      paragraphs: [
        'Minor hockey is expensive. Estimates commonly put average spending at around $1,000 to $1,500 per player per year once registration, equipment, ice time and travel are included, and competitive players can cost much more once tournaments, extra training and travel teams are added.',
        'Across the country, annual spending on hockey equipment and apparel alone is estimated at $600 million to $900 million or more. Skates, sticks, helmets and protective gear need regular replacement as children grow, and many families buy team apparel and accessories every season.',
        'Spending is also spread across many categories. Families buy food and drinks at and around the rink, fuel for long drives, hotel rooms for tournaments, vehicles big enough for hockey bags, and phone plans that keep them connected to team group chats. Hockey shapes household spending well beyond equipment.',
        'Those figures help explain why affordability is one of the most discussed issues in Canadian hockey. Associations, governing bodies and community groups run equipment swaps, subsidies and lower-cost programs to keep the game accessible.',
      ],
      // TODO: verify the $1,000–$1,500 per player and $600M–$900M equipment estimates and cite sources; consider adding a separate figure for competitive (rep) players if a reliable source exists.
    },
    {
      heading: 'Minor Hockey in Toronto and the GTA',
      paragraphs: [
        'The Greater Toronto Area is home to one of the largest concentrations of minor hockey in the world. The Greater Toronto Hockey League (GTHL), which runs competitive and house-league hockey across much of Toronto, is often described as the largest minor hockey organization of its kind, and neighbouring associations in Mississauga, Peel, York and Durham add tens of thousands more players.',
        'Ice time is one of the GTA’s biggest constraints. Demand for rinks is high, so practices are often scheduled very early in the morning or late at night, and many associations buy ice across several facilities. That pressure is one reason early-morning training programs have become popular with competitive families.',
        'For families in Etobicoke and the west end, that density means plenty of choice: house league, Select, A, AA and AAA teams, plus training programs, camps and clinics. It also means busy rinks, early ice times and long drives across the city for games.',
      ],
      // TODO: add the GTHL’s current player/team count from its latest annual report (gthlcanada.com) and verify the "largest" claim before publishing.
    },
    {
      heading: 'What the Numbers Mean for Sponsors',
      visuals: [
        {
          "type": "table",
          "title": "Team-by-team sponsorship vs a central platform",
          "columns": [
            "",
            "Team by team",
            "Central platform (the VSG model)"
          ],
          "rows": [
            [
              "Who sells",
              "Volunteers, one team at a time",
              "One central team for the whole association or league"
            ],
            [
              "Pricing",
              "Inconsistent from team to team",
              "Standard pricing"
            ],
            [
              "Categories",
              "Rarely protected",
              "Category exclusivity"
            ],
            [
              "Reporting",
              "Usually none",
              "Consistent reporting for every sponsor"
            ]
          ]
        },
      ],
      paragraphs: [
        'For brands, minor hockey offers a rare combination: a large, engaged audience that shows up in person, week after week, in a trusted community setting. Hockey families are high-frequency, needs-based consumers who buy food on the go, fuel, vehicles, financial products, mobile plans and, of course, a lot of equipment.',
        'The audience is also unusually reachable. Families gather in predictable places at predictable times, they talk to each other constantly, and they pay attention to the organizations and businesses that support their children. Few other channels combine that reach with that level of trust.',
        'The challenge has always been structure. Minor hockey sponsorship is traditionally sold team by team, by volunteers, at inconsistent prices and without reporting. That makes it hard for regional and national brands to invest at a meaningful scale.',
        'Villani Sports Group was created to change that. VSG works with large minor hockey associations and Junior A leagues to package sponsorship into centralized, sponsor-ready platforms with standard pricing, category exclusivity and consistent reporting. The goal is to turn the numbers above into partnerships that benefit families, associations and sponsors alike.',
      ],
    },
    {
      heading: 'Key Takeaways',
      paragraphs: [],
      bullets: [
        'Roughly 600,000 registered players and more than 230,000 registered team personnel nationwide',
        'Two to four ice sessions per player per week through an eight-to-nine-month season',
        'More than 50 million player ice sessions a year across more than 3,000 rinks',
        'Average family spending of roughly $1,000 to $1,500 per player per year',
        'An estimated $600 million to $900 million or more spent on equipment and apparel annually',
      ],
    },
  ],
  faqs: [
    {
      question: 'How many kids play minor hockey in Canada?',
      answer: 'Hockey Canada registers roughly 600,000 players nationwide across all levels, most of them in minor hockey.',
    },
    {
      question: 'How much does minor hockey cost per year?',
      answer: 'Estimates commonly put average spending at about $1,000 to $1,500 per player, with competitive hockey often costing more.',
    },
    {
      question: 'How many rinks are there in Canada?',
      answer: 'Canada has more than 3,000 indoor rinks, many of them municipal facilities used year-round.',
    },
    {
      question: 'Why do brands sponsor minor hockey?',
      answer: 'Minor hockey offers frequent, in-person contact with engaged families in a trusted community setting.',
    },
  ],
  cta: {
    title: 'Reach Hockey Families at Scale',
    subtitle: 'Talk to VSG about association-wide minor hockey sponsorship.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/minor-hockey-sponsorship', '/corporate-hockey-sponsorship', '/news/sports-sponsorship-roi', '/what-we-do'),
};

export default article;
