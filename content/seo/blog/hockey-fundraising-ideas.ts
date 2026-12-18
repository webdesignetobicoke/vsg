import type { ArticleContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const article: ArticleContent = {
  path: '/news/hockey-fundraising-ideas',
  title: 'Hockey Fundraising Ideas for Teams & Associations | VSG',
  description:
    'Practical hockey fundraising ideas for minor hockey teams and associations, from events to sponsorship, plus tips to raise more with less work. Read on.',
  h1: 'Hockey Fundraising Ideas That Work',
  datePublished: '2026-12-18',
  summary:
    'Hockey is expensive, and almost every team ends up fundraising. These hockey fundraising ideas are grouped by effort and return, with tips on making each one work and a look at when sponsorship is the better option.',
  intro: [
    'Ice time, tournaments, travel, team apparel and equipment all add up, and in minor hockey the gap between what registration covers and what a season costs usually lands on parents. That is why team managers and association boards spend so much time searching for hockey fundraising ideas that raise real money without burning out the same handful of volunteers.',
    'The ideas below are organized into three groups: quick wins that any team can run, bigger events that take planning, and ongoing programs that raise money in the background. At the end, we look at how minor hockey fundraising and corporate sponsorship differ, and when it makes sense to move from one to the other.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey fundraising ideas that work", description: "Practical fundraising ideas for minor hockey teams and associations, and when to move to sponsorship." },
  sections: [
    {
      heading: 'Quick Hockey Fundraising Ideas for Any Team',
      paragraphs: [
        'These ideas need little upfront cost and can be organized in a few weeks.',
      ],
      bullets: [
        '50/50 draws at home games or tournaments, run in line with your local lottery licensing rules',
        'Bottle and can drives, which work especially well in neighbourhoods close to the rink',
        'Car washes in spring or early fall, ideally at a sponsor’s location',
        'Bake sales or snack tables at home tournaments',
        'Restaurant nights, where a local restaurant donates a share of an evening’s sales',
        'Skate-a-thons or shoot-outs where players collect pledges per lap or per goal',
      ],
      // TODO: if you want to mention specific Ontario raffle/50-50 licensing rules, verify with the AGCO or your municipality first.
    },
    {
      heading: 'Bigger Events Worth the Effort',
      paragraphs: [
        'Larger events take more planning, but they can raise more and bring families together. Spread the workload across a committee rather than leaving it with one parent. Start planning at least two to three months ahead, confirm your venue first, and work backwards from the date.',
      ],
      subsections: [
        {
          heading: 'Team or association tournament',
          paragraphs: ['Hosting a tournament can be a major fundraiser for an association. Revenue comes from team entry fees, gate admission, concessions, apparel and raffles. It also raises your organization’s profile. Book ice early and plan staffing carefully.'],
        },
        {
          heading: 'Silent auction or gala',
          paragraphs: ['Local businesses are often willing to donate items or experiences. Bundle smaller items into themed baskets, and pair the auction with a family dinner or a year-end awards night.'],
        },
        {
          heading: 'Golf tournament',
          paragraphs: ['A spring or summer golf day works well for associations with strong parent and alumni networks. Hole sponsors are an easy entry point for local businesses.'],
        },
        {
          heading: 'Alumni or parents versus players game',
          paragraphs: ['A fun, low-cost event that sells tickets, food and raffle prizes while building community spirit. Players love the chance to skate against their parents or former players, and families tend to bring grandparents and friends, which widens your audience.'],
        },
        {
          heading: 'Trivia or games night',
          paragraphs: ['A trivia night at a local hall or restaurant is simple to run and appeals to parents. Charge per table, add a raffle, and ask a local business to sponsor the prizes. It is also a good way for new families to get to know each other early in the season.'],
        },
      ],
    },
    {
      heading: 'Ongoing Fundraising Programs',
      paragraphs: [
        'Some of the most reliable hockey fundraising runs quietly all season. These programs need a coordinator and a little setup, but once running they bring in steady money without the stress of a big event.',
      ],
      bullets: [
        'Gift card programs, where families buy grocery or gas cards they would use anyway and a percentage goes to the team',
        'Apparel and spirit wear sales with a margin built in',
        'Seasonal product sales such as holiday wreaths, poinsettias or chocolate bars',
        'Online donation pages for grandparents, alumni and friends of the team',
        'Partnerships with local businesses that donate a share of purchases tagged to your team',
      ],
    },
    {
      heading: 'Tips to Raise More with Less Work',
      paragraphs: [
        'The best hockey fundraising ideas fail when they are run badly, and modest ideas succeed when they are run well. Organization matters more than the idea itself. A few habits make a big difference.',
      ],
      bullets: [
        'Set a clear goal and say what it pays for, such as a tournament entry or new goalie equipment',
        'Choose two or three fundraisers per season rather than six or seven small ones',
        'Share the work: assign a lead for each event and rotate roles each year',
        'Track results so next year’s committee knows what worked',
        'Thank everyone publicly, including donors, volunteers and businesses',
        'Offer families an opt-out payment, since some would rather pay than sell',
      ],
    },
    {
      heading: 'Minor Hockey Fundraising vs Sponsorship',
      visuals: [
        {
          "type": "table",
          "title": "Fundraising vs sponsorship at a glance",
          "columns": [
            "",
            "Fundraising",
            "Sponsorship"
          ],
          "rows": [
            [
              "Who pays",
              "Families and the community",
              "A business"
            ],
            [
              "What they get",
              "A product, an event or a good feeling",
              "Defined rights: visibility, recognition, category exclusivity"
            ],
            [
              "Who does the work",
              "Families and volunteers",
              "Volunteers, or a central sponsorship team"
            ],
            [
              "Best for",
              "Single teams and short-term goals",
              "Associations and leagues seeking multi-year support"
            ]
          ]
        },
      ],
      paragraphs: [
        'Minor hockey fundraising and sponsorship are often treated as the same thing, but they are different. Fundraising asks families and the community for money through events and sales. Sponsorship exchanges defined rights, such as visibility, recognition and category exclusivity, for an investment from a business.',
        'For a single team, small sponsorships from local businesses are a natural add-on to fundraising. For a league or association, a professional sponsorship program can do much more. It can bring in larger, multi-year commitments from regional and national brands, reduce how much families need to fundraise, and take the selling burden off volunteers.',
        'A simple test: if your volunteers are spending more time chasing local businesses for small cheques than running events with families, your organization has probably outgrown team-by-team sponsorship. At that point, a central program with clear packages and one point of contact will usually raise more, and it will be far easier to renew year after year.',
        'The catch is that larger sponsors expect structure: defined packages, protected categories, central contracting and reporting. That is the gap Villani Sports Group was built to fill. We package and sell sponsorship at the league and association level on a commission basis, so the organization keeps control of hockey while VSG handles the commercial side.',
      ],
    },
    {
      heading: 'Planning Your Season',
      visuals: [
        {
          "type": "steps",
          "title": "A simple fundraising season plan",
          "steps": [
            {
              "title": "September: set the plan",
              "text": "Map the calendar, set a target for each effort and share it with families."
            },
            {
              "title": "Fall: run the big event",
              "text": "Hold your main event when families have the most energy, away from tryouts and holiday tournaments."
            },
            {
              "title": "Winter: keep it light",
              "text": "Avoid clashing with playoffs. Ongoing programs can keep running in the background."
            },
            {
              "title": "Spring: lighter efforts",
              "text": "Use simple, low-effort fundraisers to close any gap."
            },
            {
              "title": "Season end: report back",
              "text": "Share what was raised and how it was spent, so families are willing to help again."
            }
          ]
        },
      ],
      paragraphs: [
        'Map your fundraising calendar at the start of the season. Put the big event where families have the most energy, often in the fall, and keep spring for lighter efforts. Avoid clashing with tryouts, playoffs and holiday tournaments, when families already have little time to spare.',
        'Communicate the plan to families early. When parents know in September that there will be one tournament, one product sale and one spring event, with a clear target for each, participation goes up and last-minute requests go down.',
        'Keep the money transparent as well. Share a simple summary of what was raised and how it was spent at the end of the season. Families who can see where their effort went are far more willing to help again next year.',
        'Most importantly, decide what fundraising is for. If it is filling a gap that never closes, it may be time to look at sponsorship as a longer-term solution.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the easiest hockey fundraiser to run?',
      answer: 'Bottle drives, restaurant nights and 50/50 draws need little upfront cost and can be organized quickly. Check local licensing rules for any draw.',
    },
    {
      question: 'How much should a minor hockey team fundraise?',
      answer: 'It depends on your budget. Start with the cost of the season, subtract registration and team fees, and set a clear goal for the difference.',
    },
    {
      question: 'Is sponsorship better than fundraising?',
      answer: 'They do different jobs. Fundraising involves families and the community. Sponsorship brings in business investment in exchange for defined rights.',
    },
    {
      question: 'Can VSG help our association with sponsorship?',
      answer: 'Yes. VSG packages, sells and manages sponsorship for Junior A leagues and large minor hockey associations.',
    },
  ],
  cta: {
    title: 'Ready to Go Beyond Fundraising?',
    subtitle: 'Talk to VSG about a professional sponsorship program for your league or association.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/sponsorship-for-hockey-associations', '/minor-hockey-sponsorship', '/news/how-to-get-sponsors-for-a-hockey-team', '/contact'),
};

export default article;
