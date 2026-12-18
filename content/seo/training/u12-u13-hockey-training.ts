import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/u12-u13-hockey-training',
  title: 'U12 & U13 Hockey Training in Etobicoke | VSG',
  description:
    'U13 hockey training in Etobicoke: six early-morning sessions and six development pillars for competitive U12 and U13 players. Check dates and register.',
  h1: 'U12 & U13 Hockey Training',
  eyebrow: 'U12/U13 · Morning Skate',
  heroSubtitle: 'Six sessions. Six development pillars. Purposeful training at game speed.',
  intro: [
    'U13 hockey training needs to match a faster game. By U12 and U13, players are bigger, quicker and more tactical, and the gap between a good decision and a turnover is a fraction of a second. Morning Skate gives competitive U12 and U13 players six focused sessions in two weeks to sharpen the skills and reads that matter at that speed.',
    'Sessions run on Monday, Wednesday and Thursday mornings at Canlan Etobicoke. Groups are capped at 12–15 skaters, and every player plays at the Select, A, AA or AAA level.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "U12 and U13 hockey training", description: "Six development pillars for U12/U13 players, from skating at tempo to complete game flow." },
  sections: [
    {
      heading: 'U13 Hockey Training Across Six Pillars',
      paragraphs: [
        'The U12/U13 block has two more sessions than the U10/U11 block. That extra time allows the curriculum to split offensive play, odd-man situations and pressure into their own sessions before bringing everything together at the end.',
      ],
      bullets: [
        'Foundations of Flow: skating, puck handling, passing and shooting through continuous movement',
        'Transitions & Regroups: puck support, timing, regroups and attacking with speed',
        'Offensive Execution: passing combinations, offensive movement, zone entries and finishing',
        'Odd-Man Situations: 2-on-1 and 3-on-2 execution, spacing and offensive decision-making',
        'Pressure & Competition: puck protection, competitive situations and execution under pressure',
        'Complete Game Flow: integrating every pillar through continuous, game-like sequences',
      ],
    },
    {
      heading: 'What Changes in U12 Hockey Training',
      paragraphs: [
        'U12 hockey training shifts the emphasis from learning a skill to using it well. Players already know how to pass and shoot. The work now is choosing when, under what pressure, and with what support. That is why odd-man rushes, zone entries and puck protection take up more of the block.',
        'Hockey IQ becomes a bigger part of every drill. Coaches add reads, such as a back-checker, a second defender or a closing lane, so players learn to scan, decide and execute in one motion.',
        'Physical change is part of this age too. Players going through growth spurts can lose some coordination for a while, and focused edgework and stride work help them adjust to longer limbs and a new centre of gravity.',
      ],
    },
    {
      heading: 'Youth Hockey Training Before the School Day',
      paragraphs: [
        'U12/U13 sessions start earlier than the younger group, so players finish with plenty of time to get to school. Three mornings a week for two weeks is a real commitment, but it is a short one. Many families plan blocks around their team calendar, choosing weeks without weekend tournaments.',
        'Older players often appreciate the routine. An early skate before school gives them a sense of ownership over their development that team practice, where the coach sets the agenda, cannot always provide.',
      ],
    },
    {
      heading: 'Preparing for the Next Level',
      paragraphs: [
        'U13 is a key year in Ontario minor hockey, and many players and parents start thinking about what comes after. Whatever path your player is on, the habits that help most are the ones Morning Skate trains: skating with the puck at speed, protecting it under pressure, making the right play on the rush and competing on every shift.',
        'We focus on development, not promises. No program can guarantee a roster spot, but players who train with purpose give themselves the best chance when the opportunity comes.',
      ],
      // TODO (optional): if you want to reference the OHL Priority Selection or U14/U15 pathways, confirm details before adding.
    },
    {
      heading: 'How Six Sessions Fit Together',
      visuals: [
        {
          "type": "steps",
          "title": "How a six-session block builds",
          "steps": [
            {
              "title": "Early sessions",
              "text": "Re-establish clean skating and puck skills at a high tempo."
            },
            {
              "title": "Middle sessions",
              "text": "Attack: regroups, zone entries and odd-man rushes."
            },
            {
              "title": "Final sessions",
              "text": "Add pressure and bring everything together in continuous, game-like sequences."
            }
          ]
        },
      ],
      paragraphs: [
        'The six sessions are designed as one piece. Early sessions re-establish clean skating and puck skills at a high tempo, because even strong U13 players benefit from sharpening the basics. The middle sessions focus on attacking: regroups, entries and odd-man rushes. The final sessions add pressure and bring everything together in continuous, game-like sequences.',
        // TODO: add your policy on missed sessions (make-ups, credits or none).
        'Missing a session is not ideal, but it does not break the block. Each session reinforces earlier pillars, so a player who misses one will still meet those ideas again before the block ends.',
        'Returning players get new drill packages each time, so a second or third block feels different even though the pillars stay the same. That is by design: the principles stay constant while the challenges keep players thinking.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How many sessions are in a U12/U13 block?',
      answer: 'Six 60-minute sessions over two weeks, on Monday, Wednesday and Thursday mornings.',
    },
    {
      question: 'What time do U12/U13 sessions run?',
      answer: 'The current session time is shown in the panel on this page and on the Morning Skate page.',
    },
    {
      question: 'Who is this block designed for?',
      answer: 'Competitive U12 and U13 players at the Select, A, AA or AAA level.',
    },
    {
      question: 'Is there a cap on group size?',
      answer: 'Yes. Each group has 12–15 skaters so every player gets a high number of reps.',
    },
    {
      question: 'Where is the training?',
      answer: 'Canlan Etobicoke (the CWENCH Centre), 1120 Martin Grove Road, Etobicoke.',
    },
  ],
  cta: {
    title: 'Register for U12/U13',
    subtitle: 'Six sessions, six pillars, one complete training experience.',
    buttonLabel: 'View U12/U13 Dates',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/u10-u11-hockey-training', '/aaa-hockey-training', '/hockey-skills-training-toronto'),
  service: {
    name: 'U12 & U13 Hockey Training',
    serviceType: 'Youth hockey training',
    areaServed: ['Etobicoke', 'Toronto', 'Mississauga'],
    audience: 'Parents of competitive U12 and U13 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
