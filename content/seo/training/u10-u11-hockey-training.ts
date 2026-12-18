import type { LandingPageContent } from '@/lib/seo';
import { morningSkatePrograms } from '@/content/morningSkate';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/u10-u11-hockey-training',
  title: 'U10 & U11 Hockey Training in Etobicoke | VSG',
  description:
    'U10 hockey training in Etobicoke: four small-group sessions and four development pillars for competitive U10 and U11 players. See dates and register now.',
  h1: 'U10 & U11 Hockey Training',
  eyebrow: 'U10/U11 · Morning Skate',
  heroSubtitle: 'Four sessions. Four development pillars. Built for competitive U10 and U11 players.',
  intro: [
    'U10 hockey training has a big job. Ages nine and ten are when skating mechanics, puck control and basic reads become habits, good or bad, that players carry for years. Morning Skate gives competitive U10 and U11 players a focused, two-week block of small-group ice to build those habits the right way.',
    'Each U10/U11 block includes four 60-minute sessions on Monday and Wednesday mornings at Canlan Etobicoke. Groups have 12–15 skaters, all playing at the Select, A, AA or AAA level, and each session centres on one of four development pillars.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "U10 and U11 hockey training", description: "Four development pillars for U10/U11 players, in early-morning sessions at Canlan Etobicoke." },
  sections: [
    {
      heading: 'U10 Hockey Training Built on Four Pillars',
      paragraphs: [
        'The U10/U11 curriculum follows a clear progression. The first session lays the foundation and each session after builds on it, so by the end of the block players are using every skill together.',
      ],
      bullets: [
        'Foundations of Flow: skating, edgework, puck handling, passing and shooting through continuous movement',
        'Transitions & Regroups: puck support, passing combinations, timing, spacing, and moving from defence to offence with speed',
        'Offensive Execution & Odd-Man Situations: offensive movement, zone entries, 2-on-1 and 3-on-2 execution, and finishing at the net',
        'Compete & Complete Game Flow: puck protection, competitive battles, small-area games and execution under pressure',
      ],
    },
    {
      heading: 'Why This Age Matters',
      paragraphs: [
        'U11 hockey training is often the first time players meet structured, high-tempo drills outside their team. At this age, players learn quickly when they get lots of touches and clear feedback, and they lose interest when they stand in line. That is why groups are small and drills are continuous.',
        'Parents sometimes worry that structured training is too serious for nine and ten year olds. The opposite tends to be true. Players at this age love to compete and love to see themselves improve, and a fast, well-run session gives them both.',
        'It is also an age where confidence matters as much as technique. Small-area games and compete drills are fun, and they teach young players to protect the puck and battle without fear, which carries straight into their league games.',
      ],
    },
    {
      heading: 'Hockey Training for Youth That Fits Family Life',
      paragraphs: [
        'Good hockey training for youth has to work for parents as well as players. U10/U11 sessions run on Monday and Wednesday mornings and finish with time to get to school. Two sessions a week for two weeks is a manageable commitment, even for families with more than one child in hockey.',
        'Because each block stands alone, you can try one block, see how your player responds to early ice, and decide on the next one from there.',
        'Many U10 and U11 players are surprised by how much they enjoy early ice. The rink is quiet, the group is focused and there is a real sense of accomplishment in finishing a hard session before most of their classmates are out of bed. That sense of ownership is a healthy thing to build at this age.',
      ],
    },
    {
      heading: 'What Players Need',
      paragraphs: [
        'Players should arrive in full equipment, ready to step on the ice at the start time, with a water bottle and a stick they are comfortable with. A good breakfast or snack beforehand helps; a 60-minute high-tempo session takes energy.',
        'No tryout is needed. If your child plays competitive hockey in the U10 or U11 age group, they can register for any open block.',
      ],
      // TODO: confirm equipment requirements (e.g. full cage, neck guard) and whether players should arrive dressed.
    },
    {
      heading: 'Where and When',
      visuals: [
        {
          type: 'table',
          title: 'Morning Skate schedule and pricing',
          columns: ['Age group', 'Days', 'Time', 'Sessions per block', 'Price per block'],
          rows: morningSkatePrograms.map((p) => [p.ageGroup, p.trainingDays, p.sessionTime, String(p.sessions), `$${p.priceCad.toFixed(2)} + HST`]),
          note: '60-minute sessions at Canlan Etobicoke, 1120 Martin Grove Road. Groups of 12–15 Select, A, AA and AAA skaters.',
        },
      ],
      paragraphs: [
        'Sessions take place at Canlan Etobicoke (the CWENCH Centre), 1120 Martin Grove Road, Etobicoke. The rink is easy to reach from across Etobicoke and from neighbouring parts of Toronto and Mississauga.',
        'Current block dates, times, availability and pricing are shown on the Morning Skate page and in the panel on this page. When a block is marked “registration opens soon”, you can see the dates early and plan ahead.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How many sessions are in a U10/U11 block?',
      answer: 'Four 60-minute sessions over two weeks, on Monday and Wednesday mornings.',
    },
    {
      question: 'What level does my U10 or U11 player need to be?',
      answer: 'Morning Skate is designed for competitive players at the Select, A, AA or AAA level.',
    },
    {
      question: 'Can my U9 player join?',
      answer: 'The program is designed for U10 to U13 players. Younger players are not part of the current age groups.',
    },
    {
      question: 'What does a U10/U11 block cost?',
      answer: 'The current price per block is shown on this page and on the Morning Skate page. HST is added at checkout.',
    },
    {
      question: 'Can my child attend more than one block?',
      answer: 'Yes. Drill packages rotate every block, so returning players get new challenges while working on the same pillars.',
    },
  ],
  cta: {
    title: 'Register for U10/U11',
    subtitle: 'Four sessions, four pillars, one complete training experience.',
    buttonLabel: 'View U10/U11 Dates',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/u12-u13-hockey-training', '/hockey-training-etobicoke', '/youth-hockey-development-program'),
  service: {
    name: 'U10 & U11 Hockey Training',
    serviceType: 'Youth hockey training',
    areaServed: ['Etobicoke', 'Toronto', 'Mississauga'],
    audience: 'Parents of competitive U10 and U11 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
