import type { LandingPageContent } from '@/lib/seo';
import { morningSkatePrograms } from '@/content/morningSkate';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-skills-training-toronto',
  title: 'Hockey Skills Training in Toronto & Etobicoke | VSG',
  description:
    'Hockey skills training in Toronto and Etobicoke for U10–U13 players: skating, puck handling, passing and shooting at game speed. See blocks and register.',
  h1: 'Hockey Skills Training in Toronto',
  eyebrow: 'Skills · Morning Skate',
  heroSubtitle: 'Skating, puck skills, passing and shooting, trained together at the speed of a real game.',
  intro: [
    'Hockey skills training is most useful when the skills survive contact with a real game. A player who can stickhandle through pylons but loses the puck the moment a defender closes in has a skill that has not yet transferred. Morning Skate is built to close that gap for competitive U10–U13 players in Toronto and Etobicoke.',
    'Sessions run at Canlan Etobicoke in small groups of 12–15 skaters. Over a two-week block, players train their hockey skills in continuous movement, adding speed, decisions and pressure until the skills hold up in game-like situations.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey skills training in Toronto", description: "Game-speed hockey skills training: skating, puck handling, passing, shooting and battles." },
  sections: [
    {
      heading: 'The Hockey Skills We Train',
      paragraphs: [
        'Hockey skills development starts with the basics, but it does not stay there for long. Each session layers skills on top of one another so players learn to combine them, which is how the game asks for them.',
      ],
      bullets: [
        'Skating and edgework: stride, crossovers, tight turns, pivots and changes of direction',
        'Puck handling: protecting the puck in motion, receiving passes in stride and carrying with your head up',
        'Passing: timing, weight and accuracy, including passing combinations through the neutral zone',
        'Shooting: releasing quickly off the rush and finishing in tight around the net',
        'Puck protection and battles: using body position and edges to keep possession under pressure',
      ],
    },
    {
      heading: 'Hockey Skills Training at Game Speed',
      paragraphs: [
        'Our drills are continuous. Instead of one player going while others watch, groups cycle through flow drills where skating, receiving, passing and shooting happen in one sequence. That raises the tempo and the number of touches each player gets in a 60-minute session.',
        'Game speed also means game decisions. Once a skill is solid, we add a read: a defender, a support player, a choice between passing and shooting. This is where hockey IQ grows, and it is the part of hockey skills training that most often gets skipped.',
      ],
    },
    {
      heading: 'Skills Development for Different Ages',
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
        'U10 and U11 players are at an age where movement skills set the ceiling for everything else. Their four-session block focuses heavily on flow, edges and puck control, then builds to transitions, odd-man situations and compete drills.',
        'U12 and U13 players train in a six-session block. The extra sessions give room to work separately on offensive execution, odd-man play and pressure situations before bringing everything together in complete game-flow sequences.',
      ],
    },
    {
      heading: 'Finding Hockey Skills Training Near Me',
      paragraphs: [
        'For many families, “hockey skills training near me” really means “close enough to do before school”. Canlan Etobicoke at 1120 Martin Grove Road is a familiar rink for west-end families and is reachable from much of Toronto and from Mississauga.',
        'Because Morning Skate uses one rink and one schedule for each age group, planning is simple. Pick a block, put the dates in the family calendar, and the routine takes care of itself.',
        'Training early has another benefit: the skills are fresh when your player arrives at team practice later that week. Coaches and teammates notice when a player starts protecting the puck better or releasing a shot faster, and that confidence feeds into games.',
      ],
    },
    {
      heading: 'Small Groups, Real Feedback',
      paragraphs: [
        'Hockey skills in Toronto are taught in plenty of large-group settings. The trade-off is less feedback per player. Capping each group at 12–15 skaters means coaches can watch each player’s technique, correct it on the spot, and still run the small-area and odd-man drills that need a full group of players.',
        'Every player in the program plays competitive minor hockey at the Select, A, AA or AAA level, so the pace stays high and the drills can assume a solid base of skating and puck skills.',
        'Feedback is short and specific: a stick position, a knee bend, where to look before receiving a pass. Small corrections like these, repeated across a two-week block, are what turn a drill into a habit.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Which hockey skills does Morning Skate focus on?',
      answer: 'Skating and edgework, puck handling, passing, shooting, transitions, zone entries, odd-man play, puck protection and battles.',
    },
    {
      question: 'Is this a shooting clinic or a skating clinic?',
      answer: 'Neither on its own. Skills are trained together in continuous drills so they transfer to games.',
    },
    {
      question: 'How big are the groups?',
      answer: 'Each group has 12–15 skaters, which keeps tempo high and gives coaches time to correct technique.',
    },
    {
      question: 'Do you offer hockey skills training for adults?',
      answer: 'No. Morning Skate is designed only for competitive U10–U13 minor hockey players.',
    },
  ],
  cta: {
    title: 'Build Skills That Show Up on Game Day',
    subtitle: 'Reserve a spot in the next Morning Skate block at Canlan Etobicoke.',
    buttonLabel: 'See Dates & Register',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/youth-hockey-development-program', '/hockey-clinics-toronto', '/news/hockey-skills-drills'),
  service: {
    name: 'Hockey Skills Training',
    serviceType: 'Hockey skills training',
    areaServed: ['Toronto', 'Etobicoke'],
    audience: 'Parents of competitive U10–U13 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
