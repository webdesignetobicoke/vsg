// Morning Skate Hockey – program content. Edit here, no page changes needed.

// Set to true to put Morning Skate live: shows the page, nav and footer links, sitemap entry and registration payments.
export const MORNING_SKATE_LIVE = true;

export type MorningSkateProgram = {
  id: string; // used by the registration form and payment API
  ageGroup: string;
  sessionsWord: string; // 'Four' / 'Six' – used in headings
  sessions: number;
  trainingDays: string;
  sessionTime: string;
  priceCad: number;
  intro: string;
  pillars: { title: string; description: string }[];
};

export const morningSkatePrograms: MorningSkateProgram[] = [
  {
    id: 'u10-u11',
    ageGroup: 'U10/U11',
    sessionsWord: 'Four',
    sessions: 4,
    trainingDays: 'Monday / Tuesday',
    sessionTime: '7:15 AM – 8:15 AM',
    priceCad: 299.99,
    intro:
      'Every U10/U11 Morning Skate block follows a structured four-session curriculum delivered over two weeks. Through continuous-flow drills, purposeful repetitions and game-like situations, players develop the skills, hockey IQ and decision-making required to execute at speed.',
    pillars: [
      { title: 'Foundations of Flow', description: 'Skating, edgework, puck handling, passing and shooting through continuous movement.' },
      { title: 'Transitions & Regroups', description: 'Puck support, passing combinations, timing, spacing and transitioning from defence to offence with speed.' },
      { title: 'Offensive Execution & Odd-Man Situations', description: 'Offensive movement, zone entries, 2-on-1 and 3-on-2 execution, and finishing at the net.' },
      { title: 'Compete & Complete Game Flow', description: 'Puck protection, competitive battles, small-area games and execution under pressure.' },
    ],
  },
  {
    id: 'u12-u13',
    ageGroup: 'U12/U13',
    sessionsWord: 'Six',
    sessions: 6,
    trainingDays: 'Monday / Wednesday / Thursday',
    sessionTime: '6:15 AM – 7:15 AM',
    priceCad: 449.99,
    intro:
      'Every Morning Skate block follows a structured six-session curriculum, with each session dedicated to a specific area of hockey development. Through continuous-flow drills, purposeful repetitions and game-like situations, players develop the skills, timing and decision-making required to execute at speed.',
    pillars: [
      { title: 'Foundations of Flow', description: 'Skating, puck handling, passing and shooting through continuous movement.' },
      { title: 'Transitions & Regroups', description: 'Puck support, timing, regroups and attacking with speed.' },
      { title: 'Offensive Execution', description: 'Passing combinations, offensive movement, zone entries and finishing.' },
      { title: 'Odd-Man Situations', description: '2-on-1 and 3-on-2 execution, spacing and offensive decision-making.' },
      { title: 'Pressure & Competition', description: 'Puck protection, competitive situations and execution under pressure.' },
      { title: 'Complete Game Flow', description: 'Integrating all development pillars through continuous, game-like sequences.' },
    ],
  },
];

// Add upcoming blocks here. When the list has items, the registration form shows a block selector.
//   id:      short unique id, e.g. 'nov-2026-u12'
//   program: which program it belongs to – 'u10-u11' or 'u12-u13'
//   label:   what registrants see, e.g. 'Block 1 – Nov 3–14, 2026 (Mon/Wed/Thu, 6:15–7:15 AM)'
//   full:    set true to mark a block as sold out (optional)
export const morningSkateBlocks: { id: string; program: string; label: string; full?: boolean }[] = [];

// Details shared by both programs.
export const sharedFacts = [
  { label: 'Program Duration', value: '2 weeks' },
  { label: 'Session Length', value: '60 minutes' },
  { label: 'Group Size', value: '12–15 skaters' },
  { label: 'Player Profile', value: 'Select, A, AA, AAA' },
];

export const location = { name: 'Canlan Etobicoke (CWENCH Centre)', address: '1120 Martin Grove Road, Etobicoke, ON' };
