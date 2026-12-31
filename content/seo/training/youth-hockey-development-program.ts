import type { LandingPageContent } from '@/lib/seo';
import { morningSkatePrograms } from '@/content/morningSkate';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/youth-hockey-development-program',
  title: 'Youth Hockey Development Program in Toronto | VSG',
  description:
    'Morning Skate is a hockey development program for U10–U13 players in Toronto, built on clear pillars in two-week blocks. Review the curriculum and enrol.',
  h1: 'Youth Hockey Development Program',
  eyebrow: 'Curriculum · Morning Skate',
  heroSubtitle: 'One consistent curriculum. Fresh drills and challenges every block.',
  intro: [
    'A good hockey development program has a plan you can explain in one sentence. Ours is simple: in each two-week block, competitive U10–U13 players work through a defined set of development pillars, building from individual skills to full game flow, at a pace that mirrors real hockey.',
    'Morning Skate is the youth hockey development program from Villani Sports Group. It runs at Canlan Etobicoke in Toronto’s west end, in groups of 12–15 skaters, with 60-minute sessions held early in the morning. This page explains how the curriculum is structured, why it is organized that way and what your player can expect from a block.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Youth hockey development program", description: "How Morning Skate’s development pillars build from skating to complete game flow." },
  sections: [
    {
      heading: 'How Our Hockey Development Program Is Structured',
      visuals: [
        {
          type: 'table',
          title: 'Development pillars by age stream',
          columns: ['Pillar', ...morningSkatePrograms.map((p) => p.ageGroup)],
          rows: Array.from({ length: Math.max(...morningSkatePrograms.map((p) => p.pillars.length)) }, (_, i) => [
            String(i + 1),
            ...morningSkatePrograms.map((p) => p.pillars[i]?.title ?? '–'),
          ]),
        },
      ],
      paragraphs: [
        'Every block delivers the complete training experience. Rather than spreading a skill over an entire season, each session targets one development pillar while carrying forward everything learned in the sessions before it. By the final session, players are combining every pillar in continuous, game-like sequences.',
        'Rotating drill packages keep the program fresh. A player who returns for a second or third block meets the same principles in new drills and new challenges, which deepens learning instead of repeating it.',
      ],
    },
    {
      heading: 'The Development Pillars',
      paragraphs: [
        'U10/U11 players complete four sessions built on four pillars. U12/U13 players complete six sessions built on six pillars, which split some of the younger group’s themes into more detail.',
      ],
      subsections: [
        {
          heading: 'U10/U11: four pillars',
          paragraphs: [],
          bullets: [
            'Foundations of Flow: the movement and puck skills everything else is built on',
            'Transitions & Regroups: support, timing and spacing when the puck changes direction',
            'Offensive Execution & Odd-Man Situations: entering the zone and turning numbers advantages into chances',
            'Compete & Complete Game Flow: winning battles and linking every skill under pressure',
          ],
        },
        {
          heading: 'U12/U13: six pillars',
          paragraphs: [],
          bullets: [
            'Foundations of Flow',
            'Transitions & Regroups',
            'Offensive Execution',
            'Odd-Man Situations',
            'Pressure & Competition',
            'Complete Game Flow',
          ],
        },
      ],
    },
    {
      heading: 'Why a Short-Block Training Program Works',
      paragraphs: [
        'A hockey training program does not need to last all season to change how a player moves. Short, intense blocks create focus. Players know they have a fixed number of sessions, coaches know exactly what each session must achieve, and parents can see the progression from the first skate to the last.',
        'Blocks also fit around the competitive calendar. Families can schedule a block during a quieter part of the season and step away during busy tournament stretches without losing their place in a long-term commitment.',
      ],
    },
    {
      heading: 'What Makes This an Ice Hockey Training Program, Not a Practice',
      paragraphs: [
        'Team practices have to prepare a whole roster for the next game: systems, special teams and line rushes. An ice hockey training program like Morning Skate has one job, which is individual development. With 12–15 skaters and no game plan to install, every drill is chosen for repetitions, tempo and decision-making.',
        'That is why the two work well together. Players bring sharper skills back to their team, and their team practices give them a place to apply them.',
      ],
      // TODO: add coach names, certifications and experience once confirmed. Do not publish placeholder bios.
    },
    {
      heading: 'Choosing the Right Age Stream',
      paragraphs: [
        'Players register in the stream that matches their minor hockey age group: U10/U11 or U12/U13. The streams differ in more than session count. Younger players spend more of each session on the movement and puck skills that everything else depends on. Older players move faster into odd-man play, pressure situations and full game-flow sequences that reflect the speed of U12 and U13 hockey.',
        'If your child is at the top of the U11 age group and already plays at a high level, stay in the U10/U11 stream. The curriculum is built for the age group, and getting the foundations right at that stage pays off for years. When they move up to U12, they will be ready for the six-pillar block.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How long is each development block?',
      answer: 'Each block runs over two weeks. U10/U11 blocks include four 60-minute sessions and U12/U13 blocks include six.',
    },
    {
      question: 'Is the curriculum the same every block?',
      answer: 'The pillars stay the same, but drill packages rotate, so returning players face new drills and challenges each block.',
    },
    {
      question: 'Who is the program designed for?',
      answer: 'Competitive minor hockey players in the U10–U13 age groups who play at the Select, A, AA or AAA level.',
    },
    {
      question: 'Where does the program run?',
      answer: 'At Canlan Etobicoke (the CWENCH Centre), 1120 Martin Grove Road, Etobicoke.',
    },
    {
      question: 'How do I enrol my child?',
      answer: 'Choose a block on the Morning Skate page, complete the registration form and pay online. Your spot is held once payment is complete.',
    },
  ],
  cta: {
    title: 'Start the Next Block',
    subtitle: 'See which blocks are open for U10/U11 and U12/U13 players.',
    buttonLabel: 'View Dates & Register',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/u10-u11-hockey-training', '/u12-u13-hockey-training', '/news/hockey-skills-drills'),
  service: {
    name: 'Youth Hockey Development Program',
    serviceType: 'Youth hockey development program',
    areaServed: ['Toronto', 'Etobicoke', 'Mississauga'],
    audience: 'Parents of competitive U10–U13 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
