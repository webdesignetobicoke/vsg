// Morning Skate Hockey – program content. Edit here, no page changes needed.

// Set to true to put Morning Skate live: shows the page, nav and footer links, sitemap entry and registration payments.
export const MORNING_SKATE_LIVE = true;

// Show a "Morning Skate" link in the top navigation menu. The page itself stays live at /morning-skate either way.
export const MORNING_SKATE_IN_NAV = false;

// Ontario HST, added on top of the program price at checkout (and shown as its own line on the Stripe invoice).
export const HST_RATE = 0.13;
export function priceWithHst(priceCad: number) {
  const subtotalCents = Math.round(priceCad * 100);
  const taxCents = Math.round(subtotalCents * HST_RATE);
  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents, total: (subtotalCents + taxCents) / 100 };
}

export type MorningSkateProgram = {
  id: string; // used by the registration form and payment API
  ageGroup: string;
  sessionsWord: string; // 'Four' / 'Six' – used in headings
  sessions: number;
  trainingDays: string;
  weekdays: number[]; // 1 = Mon … 5 = Fri – used to work out each block's session dates
  sessionTime: string;
  priceCad: number;
  intro?: string; // optional paragraph under the heading
  hideCurriculumNote?: boolean; // true = hide the "One consistent curriculum…" note under the pillars
  pillars: { title: string; description: string }[];
};

export const morningSkatePrograms: MorningSkateProgram[] = [
  {
    id: 'u10-u11',
    hideCurriculumNote: true,
    ageGroup: 'U10/U11',
    sessionsWord: 'Four',
    sessions: 4,
    trainingDays: 'Monday / Wednesday',
    weekdays: [1, 3],
    sessionTime: '7:15 AM – 8:15 AM',
    priceCad: 299.99,
    pillars: [
      { title: 'Foundations of Flow', description: 'Skating, edgework, puck handling, passing and shooting through continuous movement.' },
      { title: 'Transitions & Regroups', description: 'Puck support, passing combinations, timing, spacing and transitioning from defence to offence with speed.' },
      { title: 'Offensive Execution & Odd-Man Situations', description: 'Offensive movement, zone entries, 2-on-1 and 3-on-2 execution, and finishing at the net.' },
      { title: 'Compete & Complete Game Flow', description: 'Puck protection, competitive battles, small-area games and execution under pressure.' },
    ],
  },
  {
    id: 'u12-u13',
    hideCurriculumNote: true,
    ageGroup: 'U12/U13',
    sessionsWord: 'Six',
    sessions: 6,
    trainingDays: 'Monday / Wednesday / Thursday',
    weekdays: [1, 3, 4],
    sessionTime: '6:15 AM – 7:15 AM',
    priceCad: 449.99,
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

// A block as it is stored (edited in /admin/morning-skate).
export type StoredBlock = {
  id: string;
  program: string; // 'u10-u11' or 'u12-u13'
  sessionDates: string[]; // YYYY-MM-DD, one per on-ice session
  full?: boolean; // true = sold out
  closed?: boolean; // true = visible but not open for registration yet ("Registration opens soon")
  sessionTime?: string; // optional override of the program's usual time, e.g. "6:15 AM – 7:15 AM"
};

// The time to show for a block: its own time if the admin set one, otherwise the program's usual time.
export const blockTime = (b: { sessionTime?: string } | undefined, programTime: string) => b?.sessionTime?.trim() || programTime;

// A block ready to display: adds the first/last dates and a label.
export type MorningSkateBlock = StoredBlock & {
  start: string; // first session
  end: string; // last session
  label: string; // shown in the order summary and Stripe
};

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { timeZone: 'UTC', ...opts });
export const formatDay = (iso: string) => fmt(iso, { weekday: 'short', month: 'short', day: 'numeric' }); // "Mon, Jan 18"
export const formatShort = (iso: string) => fmt(iso, { month: 'short', day: 'numeric' }); // "Jan 18"

export function buildBlock(b: StoredBlock): MorningSkateBlock {
  const sessionDates = [...b.sessionDates].sort();
  const start = sessionDates[0] ?? '';
  const end = sessionDates[sessionDates.length - 1] ?? '';
  return {
    ...b,
    sessionDates,
    start,
    end,
    label: start ? `${formatShort(start)} – ${formatShort(end)}, ${end.slice(0, 4)} (starts ${formatDay(start)})` : 'Dates to be announced',
  };
}

// Every training day of a program between two dates – used by the admin's "fill dates" button.
export function autoDates(programId: string, start: string, end: string): string[] {
  const days = morningSkatePrograms.find((p) => p.id === programId)?.weekdays ?? [];
  const out: string[] = [];
  for (let d = new Date(`${start}T12:00:00Z`); d <= new Date(`${end}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + 1)) {
    if (days.includes(d.getUTCDay())) out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

// Starting blocks, used until the first save in /admin/morning-skate.
export const defaultBlocks: StoredBlock[] = [
  { id: 'jan-2027-u10-u11', program: 'u10-u11', sessionDates: ['2027-01-18', '2027-01-20', '2027-01-25', '2027-01-27'] },
  { id: 'jan-2027-u12-u13', program: 'u12-u13', sessionDates: ['2027-01-18', '2027-01-20', '2027-01-21', '2027-01-25', '2027-01-27', '2027-01-28'] },
  { id: 'feb-2027-u10-u11', program: 'u10-u11', sessionDates: ['2027-02-01', '2027-02-03', '2027-02-08', '2027-02-10'], closed: true },
  { id: 'feb-2027-u12-u13', program: 'u12-u13', sessionDates: ['2027-02-01', '2027-02-03', '2027-02-04', '2027-02-08', '2027-02-10', '2027-02-11'], closed: true },
];

// Details shared by both programs.
export const sharedFacts = [
  { label: 'Program Duration', value: '2 weeks' },
  { label: 'Session Length', value: '60 minutes' },
  { label: 'Group Size', value: '12–15 skaters' },
  { label: 'Player Profile', value: 'Select, A, AA, AAA' },
];

export const location = { name: 'Canlan Etobicoke (CWENCH Centre)', address: '1120 Martin Grove Road, Etobicoke, ON' };
