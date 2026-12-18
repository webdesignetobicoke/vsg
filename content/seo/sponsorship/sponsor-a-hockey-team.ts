import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/sponsor-a-hockey-team',
  title: 'Sponsor a Hockey Team in Toronto | VSG',
  description:
    'Thinking about sports team sponsorship in Toronto? Sponsor hockey at league scale with category exclusivity and real reporting. Contact VSG to get started.',
  h1: 'Sponsor a Hockey Team',
  eyebrow: 'For Sponsors',
  heroSubtitle: 'Why the smartest way to sponsor a hockey team is to sponsor the whole league.',
  intro: [
    'Sports team sponsorship is often where businesses start. Someone on staff has a child on a team, the team needs jerseys or tournament fees, and a logo on the back of a sweater feels like a good way to give back. It is a generous instinct, and it does real good.',
    'If you want more than goodwill from your investment, there is a better structure. Villani Sports Group helps companies sponsor hockey at the league or association level, so one agreement covers many teams, your category is protected, and you get consistent visibility and reporting. This page explains the difference and how to get started.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "How to sponsor a hockey team", description: "How businesses can sponsor a hockey team, or every team in a league, through VSG." },
  sections: [
    {
      heading: 'The Problem with One-Team Sports Team Sponsorship',
      paragraphs: [
        'Team sponsorship is usually informal. Pricing is set by whoever is fundraising that year, assets vary from team to team, and there is rarely anything in writing about what the sponsor receives. Competitors can sponsor the next team over, and nobody reports back on results.',
        'For hockey team sponsors who want to reach more than one dressing room, the work multiplies. Ten teams means ten conversations, ten sets of terms and ten chances for something to fall through.',
        'There is also a timing problem. Team managers change every season, so the relationship a sponsor built last year often has to be rebuilt from scratch. Without a central contract, renewals depend on whoever happens to be fundraising.',
      ],
    },
    {
      heading: 'Corporate Sponsorship for Sports Teams, Done Centrally',
      paragraphs: [
        'VSG organizes corporate sponsorship for sports teams at the platform level. We partner with a league or association to define sponsorship categories, tiers and rights once, then sell and manage them across every participating team.',
      ],
      bullets: [
        'One contract covers every participating team in the league or association',
        'One sponsor per category, so competitors cannot buy in alongside you',
        'Consistent assets and visibility across teams and venues',
        'One point of contact for activation and servicing',
        'Standardized reporting so you can see what was delivered',
      ],
    },
    {
      heading: 'What Teams and Families Get',
      paragraphs: [
        'Platform sponsorship is not just better for sponsors. It removes the burden of selling from volunteer coaches and team managers, who usually have neither the time nor the commercial experience to do it well. Revenue becomes more predictable for the league or association, and multi-year agreements reduce the scramble every September.',
        'Teams keep their identity, their colours and their community relationships. VSG handles the commercial side so hockey people can focus on hockey.',
        'Families benefit when sponsorship revenue is stable. Predictable support makes it easier for leagues and associations to plan ahead for ice time, equipment and programs.',
      ],
    },
    {
      heading: 'Team Sponsorship Ideas That Fit Hockey',
      paragraphs: [
        'Good team sponsorship ideas connect your brand to moments families care about. Within a governed platform, those might include presenting recognition at a league event, a family offer tied to game nights, support for player development or community programs, or seasonal promotions around tryouts, holiday tournaments and playoffs.',
        'The best activations are planned with the hockey calendar in mind and agreed up front, so they are delivered consistently across every team rather than depending on who volunteers that season.',
      ],
      // TODO: confirm which activation types VSG currently offers so examples match real packages.
    },
    {
      heading: 'How to Sponsor a Hockey Team Through VSG',
      visuals: [
        {
          "type": "steps",
          "title": "How sponsoring through VSG works",
          "steps": [
            {
              "title": "Start a conversation",
              "text": "Tell us about your business, the communities you serve and your goals."
            },
            {
              "title": "Confirm what is open",
              "text": "We confirm which platforms and categories are available."
            },
            {
              "title": "Choose a tier",
              "text": "We recommend a tier and walk you through rights, activation and reporting."
            },
            {
              "title": "Sign one agreement",
              "text": "Contracting and renewals are handled centrally."
            }
          ]
        },
      ],
      paragraphs: [
        'Many businesses that start by sponsoring one team find they want to do more once they see the response from families. A platform sponsorship is the natural next step: the same community goodwill, multiplied across every team in the league or association.',
        'Start with a conversation. Tell us about your business, the communities you serve and what you want sponsorship to achieve. We will confirm which platforms and categories are open, recommend a tier, and walk you through the rights, activation and reporting that come with it. From there, contracting and renewals are handled centrally.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I still sponsor just my child’s team?',
      answer: 'Yes, directly with that team. VSG focuses on league- and association-level sponsorship, which offers broader reach and category protection.',
    },
    {
      question: 'How many teams does a VSG sponsorship cover?',
      answer: 'It depends on the platform. A package applies across every participating team in that league or association.',
    },
    {
      question: 'Will my logo appear on jerseys?',
      answer: 'Assets vary by platform and tier. We will confirm exactly which rights are included before you commit.',
    },
    {
      question: 'Who do I deal with after signing?',
      answer: 'VSG remains your single point of contact for activation, servicing, reporting and renewals.',
    },
  ],
  cta: {
    title: 'Sponsor Hockey the Smart Way',
    subtitle: 'One agreement. Many teams. Protected category. Real reporting.',
    buttonLabel: 'Contact VSG',
    buttonHref: '/contact',
  },
  related: related('/contact', '/hockey-sponsorship-packages', '/minor-hockey-sponsorship', '/news/how-to-get-sponsors-for-a-hockey-team'),
  service: {
    name: 'Hockey Team Sponsorship',
    serviceType: 'Sports team sponsorship',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga'],
    audience: 'Businesses looking to sponsor hockey teams',
  },
};

export default page;
