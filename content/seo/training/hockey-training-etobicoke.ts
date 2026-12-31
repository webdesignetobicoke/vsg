import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-training-etobicoke',
  title: 'Youth Hockey Training in Etobicoke (U10–U13) | VSG',
  description:
    'Searching for hockey training near me in Etobicoke? Morning Skate runs small-group U10–U13 sessions at Canlan Etobicoke. See dates and register today.',
  h1: 'Youth Hockey Training in Etobicoke',
  eyebrow: 'Morning Skate · Etobicoke',
  heroSubtitle: 'Early-morning, small-group development for competitive U10–U13 players at Canlan Etobicoke.',
  intro: [
    'If you have typed “hockey training near me” from a kitchen in Etobicoke, you probably want three things: a rink you can reach before school, a group small enough that your child gets real repetitions, and a plan that goes beyond skating laps. Morning Skate, the player development program from Villani Sports Group, was built around exactly that.',
    'We run youth hockey training in Etobicoke for competitive U10–U13 players in Select, A, AA and AAA. Every block lasts two weeks, every session is 60 minutes, and groups are capped at 12–15 skaters. Sessions take place at Canlan Etobicoke on Martin Grove Road, so for many west-end families the drive is shorter than the trip to their regular practice.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey training in Etobicoke", description: "A look inside Morning Skate, early-morning hockey training at Canlan Etobicoke for U10–U13 players." },
  sections: [
    {
      heading: 'Hockey Training Near Me: Why an Etobicoke Rink Matters',
      paragraphs: [
        'Ice hockey training near me is a practical search. Early-morning training only works if the commute is short enough that your player arrives awake and leaves with time to get to class. Training in Etobicoke keeps the trip manageable for families in neighbourhoods such as Rexdale, Thistletown, Humber Valley, Islington and Mimico, as well as for families just over the line in Mississauga.',
        'Because Morning Skate is held at the same rink for every block, you learn the routine quickly: where to park, which entrance to use and how long the drive takes at that hour. That consistency is a small thing, but on a cold weekday morning it is what keeps a family coming back.',
      ],
    },
    {
      heading: 'Training at Canlan Etobicoke',
      paragraphs: [
        'All Morning Skate sessions run at Canlan Etobicoke (the CWENCH Centre), 1120 Martin Grove Road. Many local players already know the building from league games and tournaments, which takes some of the nerves out of a new program.',
        'The rink sits in north Etobicoke, close to the major highways that connect the west end with the rest of the city. Plan to arrive a few minutes early so your player can lace up and be on the ice when the session starts. Session times are listed in the panel on this page and on the Morning Skate page, and they are kept up to date there.',
      ],
      // TODO: confirm parking, which entrance/dressing rooms players use, and how early players should arrive.
    },
    {
      heading: 'What Youth Hockey Training in Etobicoke Covers',
      paragraphs: [
        'Every block follows one consistent curriculum, with fresh drills each time so returning players are always challenged. Rather than isolating one skill per session, players work through continuous flow drills that link skills together the way they happen in a game.',
      ],
      bullets: [
        'Skating and edgework, including the crossovers and turns that open up time and space',
        'Puck handling, passing and shooting while moving at speed',
        'Transitions and regroups, puck support and attacking from defence to offence',
        'Zone entries, 2-on-1 and 3-on-2 execution, and finishing at the net',
        'Puck protection, battles and small-area games that build compete level',
      ],
    },
    {
      heading: 'Who This Training Is For',
      paragraphs: [
        'Morning Skate is designed for players who already play competitive minor hockey and want more quality ice during the season. It suits Select, A, AA and AAA players in the U10, U11, U12 and U13 age groups. U10/U11 players train in a four-session block focused on four development pillars, while U12/U13 players train in a six-session block built on six pillars.',
        'Parents often ask whether their child is “good enough”. The better question is whether your player is ready for a fast pace and a 60-minute session that keeps moving. If they already handle a full competitive schedule, they are usually ready. New players can join any block, so there is no need to wait for a season start.',
      ],
    },
    {
      heading: 'How to Register',
      visuals: [
        {
          "type": "steps",
          "title": "Registering in four steps",
          "steps": [
            {
              "title": "Choose a block",
              "text": "Pick your age group and a two-week block on the Morning Skate page."
            },
            {
              "title": "Complete the player form",
              "text": "Add your player’s details and level."
            },
            {
              "title": "Pay securely",
              "text": "Prices are per block, with HST added at checkout."
            },
            {
              "title": "Spot reserved",
              "text": "Your place is held once payment is complete."
            }
          ]
        },
      ],
      paragraphs: [
        'Registration happens online on the Morning Skate page. Choose your age group and block, complete the player form and pay securely. Your spot is reserved once payment is complete. Prices are listed per block, with HST added at checkout. Blocks marked “registration opens soon” are visible ahead of time so you can plan.',
        'Because groups are capped, popular blocks can fill. If the block you want is full, check the next one, since new dates are added through the season.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Where is Morning Skate held?',
      answer: 'All sessions take place at Canlan Etobicoke (the CWENCH Centre), 1120 Martin Grove Road, Etobicoke, Ontario.',
    },
    {
      question: 'What ages and levels can register?',
      answer: 'Morning Skate is for competitive U10–U13 minor hockey players at the Select, A, AA and AAA levels.',
    },
    {
      question: 'How many players are on the ice?',
      answer: 'Each group is capped at 12–15 skaters, so every player gets a high number of repetitions in each 60-minute session.',
    },
    {
      question: 'How long is a training block?',
      answer: 'Each block runs over two weeks. U10/U11 blocks have four sessions and U12/U13 blocks have six sessions.',
    },
    {
      question: 'Can my child join partway through the season?',
      answer: 'Yes. Every block delivers the complete curriculum with rotating drills, so new players can join any block that has space.',
    },
  ],
  cta: {
    title: 'Find Your Next Block',
    subtitle: 'See current dates, times and availability for U10–U13 Morning Skate at Canlan Etobicoke.',
    buttonLabel: 'View Morning Skate',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/u10-u11-hockey-training', '/u12-u13-hockey-training', '/hockey-training-mississauga'),
  service: {
    name: 'Youth Hockey Training in Etobicoke',
    serviceType: 'Youth hockey training',
    areaServed: ['Etobicoke', 'Toronto'],
    audience: 'Parents of competitive U10–U13 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
