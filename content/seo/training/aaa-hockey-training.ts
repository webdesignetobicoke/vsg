import type { LandingPageContent } from '@/lib/seo';
import { morningSkatePrograms } from '@/content/morningSkate';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/aaa-hockey-training',
  title: 'AAA, AA & A Hockey Training in Toronto | VSG',
  description:
    'Elite hockey training for AAA, AA, A and Select players aged U10–U13. Small groups and high-tempo blocks at Canlan Etobicoke, Toronto. Reserve a spot.',
  h1: 'AAA, AA & A Hockey Training',
  eyebrow: 'Rep Players · Morning Skate',
  heroSubtitle: 'High-tempo, small-group development for competitive rep players in the U10–U13 age groups.',
  intro: [
    'Elite hockey training should feel like the best part of a game: fast, demanding and full of decisions. Morning Skate was designed for players at the Select, A, AA and AAA levels who want more of that during the season, in a setting where every rep counts.',
    'Each block runs over two weeks at Canlan Etobicoke in Toronto’s west end. Groups are capped at 12–15 skaters, sessions are 60 minutes, and the curriculum moves quickly from individual skills into transitions, odd-man situations and battles under pressure.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "AA and AAA hockey training", description: "Small-group training for rep players: transitions, zone entries, odd-man rushes and play under pressure." },
  sections: [
    {
      heading: 'Elite Hockey Training in Toronto, Built for Rep Players',
      paragraphs: [
        'Rep players already practise and play a lot. What they often lack is focused individual development, because team ice has to cover systems, special teams and game preparation. Our elite hockey training in Toronto gives them an hour that is only about their own game.',
        'The tempo is deliberately high. Drills are continuous, rest is short, and players are expected to execute at speed. That is the environment where AAA hockey training actually prepares players for AAA hockey.',
      ],
    },
    {
      heading: 'Small Group Hockey Training',
      paragraphs: [
        'Small group hockey training gives the best of both worlds. With 12–15 skaters there are enough players to run 2-on-1s, 3-on-2s and small-area games, but few enough that coaches can see and correct each player’s details.',
        'Players also train with other competitive players. When everyone on the ice is a Select, A, AA or AAA player, the pace stays honest and good habits spread.',
        'Small groups also change how players compete. In a 3-on-2 with only a handful of players waiting, everyone gets several turns as attacker and defender in a single session. Those repeated reads, made at full speed, are hard to come by in a crowded camp or a team practice with a full roster.',
      ],
    },
    {
      heading: 'What AA and AAA Hockey Training Focuses On',
      paragraphs: [
        'At higher levels, skill gaps shrink and decisions decide games. Our AA hockey training and AAA hockey training put more emphasis on what happens with and without the puck in the moments that matter.',
      ],
      bullets: [
        'Transitions: turning defence into offence quickly, with support and spacing',
        'Zone entries: attacking with speed and making the right read at the blue line',
        'Odd-man rushes: 2-on-1 and 3-on-2 execution and finishing',
        'Pressure: protecting the puck, winning battles and executing when time and space disappear',
        'Complete game flow: linking every skill in continuous, game-like sequences',
      ],
    },
    {
      heading: 'Fitting Training Around a Rep Schedule',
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
        'AAA and AA families have full calendars. Morning Skate runs early, before school, and each block is booked separately. That means you can choose blocks that sit between tournaments or during lighter weeks, and skip blocks when the team schedule is heavy.',
        'Watch for fatigue. A player coming off a weekend tournament may benefit more from rest than from extra ice. Good development includes recovery, and the flexibility to choose blocks helps families get that balance right.',
      ],
    },
    {
      heading: 'Is Your Player Ready?',
      paragraphs: [
        'If your child plays competitive hockey in the U10–U13 age groups and handles a full rep schedule, they are likely ready for Morning Skate. The program is not tryout-based. Players register by age group, and new players can join any block.',
        'A good test is the first five minutes of a session. Ready players are moving before the whistle, listening for the next instruction and keen to try a drill again when it goes wrong. Coaches will push them, but the expectation is effort and focus rather than perfection.',
        'Players moving up from A to AA, or from AA to AAA, often find the jump in pace the hardest part of the transition. Extra time at a high tempo, alongside players at a similar level, is one of the most practical ways to prepare for it.',
      ],
      // TODO: confirm whether players are grouped by level (e.g. AAA with AAA) or only by age group.
    },
  ],
  faqs: [
    {
      question: 'Is Morning Skate only for AAA players?',
      answer: 'No. It is for competitive players at the Select, A, AA and AAA levels in the U10–U13 age groups.',
    },
    {
      question: 'Is there a tryout?',
      answer: 'No. Players register by age group. The program is designed for competitive players, so the pace reflects that level.',
    },
    {
      question: 'How is this different from team practice?',
      answer: 'Team practice prepares a roster for games. Morning Skate focuses only on individual development in small groups.',
    },
    {
      question: 'How many sessions are in a block?',
      answer: 'U10/U11 blocks have four sessions and U12/U13 blocks have six, all within two weeks.',
    },
    {
      question: 'Where are sessions held?',
      answer: 'At Canlan Etobicoke (the CWENCH Centre), 1120 Martin Grove Road, Etobicoke.',
    },
  ],
  cta: {
    title: 'Train at Game Speed',
    subtitle: 'Reserve your player’s spot in the next high-tempo block.',
    buttonLabel: 'Register Now',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/u12-u13-hockey-training', '/hockey-skills-training-toronto', '/hockey-training-toronto'),
  service: {
    name: 'AAA, AA & A Hockey Training',
    serviceType: 'Elite youth hockey training',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga'],
    audience: 'Parents of Select, A, AA and AAA minor hockey players aged U10–U13',
  },
  showMorningSkateFacts: true,
};

export default page;
