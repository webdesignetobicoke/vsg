import type { ArticleContent } from '@/lib/seo';
import { morningSkatePrograms } from '@/content/morningSkate';
import { related } from '@/content/seo/links';

const article: ArticleContent = {
  path: '/news/what-is-power-skating',
  title: 'What Is Power Skating? A Guide for Hockey Parents | VSG',
  description:
    'What is power skating, and does your child need it? A plain-language guide for hockey parents in Toronto on skills, benefits and how to choose a program.',
  h1: 'What Is Power Skating?',
  datePublished: '2026-12-18',
  summary:
    'Power skating is specialized training that teaches hockey players to skate faster, more efficiently and with better balance. Here is what it involves, who it helps and how it fits alongside regular hockey development.',
  intro: [
    'What is power skating? Ask ten hockey parents and you may get ten answers, from “skating lessons for hockey players” to “the drills where they do crossovers for an hour”. Both are partly right. Power skating is focused instruction in the mechanics of skating for hockey: how to push, glide, turn, stop and change direction with maximum speed and minimum wasted energy.',
    'Skating is the foundation of everything else in hockey, and it is also the skill that is hardest to fix later. A player who skates well gets to loose pucks first, has more time with the puck and can recover when a play goes wrong. That is why power skating for hockey is one of the most common forms of off-team training in Canada, and why parents in Toronto and across the GTA often ask whether their child needs it.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "What is power skating?", description: "What power skating is, the core skating skills it builds and how to choose a program." },
  sections: [
    {
      heading: 'What Is Power Skating, Exactly?',
      paragraphs: [
        'Power skating breaks hockey skating into its component parts and trains each one deliberately. A typical session focuses on technique first, then adds speed, then adds a puck or a decision. The aim is to make efficient skating automatic, so players can think about the game instead of their feet.',
        'A typical session might open with a dynamic warm-up and stance work, move into stride and edge drills at controlled speed, then increase tempo with starts, stops and transitions. Better programs finish by adding a puck or a simple game situation, so the new technique is tested under pressure. Instructors watch closely and give short, specific corrections between repetitions.',
        'It differs from learn-to-skate programs, which teach basic balance and movement to beginners. Power skating assumes a player can already skate and plays hockey. It also differs from general hockey practice, where skating is one of many things being worked on and technique is rarely corrected in detail.',
      ],
    },
    {
      heading: 'The Core Skills of Power Skating',
      visuals: [
        {
          "type": "steps",
          "title": "The six core skills",
          "steps": [
            {
              "title": "Stance and balance",
              "text": "Knee bend and posture, the base of every other skill."
            },
            {
              "title": "Forward stride",
              "text": "Full extension and recovery for speed."
            },
            {
              "title": "Edges",
              "text": "Inside and outside edges for control and agility."
            },
            {
              "title": "Crossovers and turns",
              "text": "Keeping speed through curves and tight turns."
            },
            {
              "title": "Starts, stops and transitions",
              "text": "Explosive first steps and quick changes of direction."
            },
            {
              "title": "Backward skating",
              "text": "Backward strides and pivots, essential for defence."
            }
          ]
        },
      ],
      paragraphs: [
        'Programs use different names and drills, but most cover the same core skills.',
      ],
      subsections: [
        {
          heading: 'Stance and balance',
          paragraphs: ['Good skating starts with knee bend, a stable upper body and weight over the balls of the feet. Many young players skate too upright, which shortens their stride and makes them easy to knock off the puck.'],
        },
        {
          heading: 'Forward stride',
          paragraphs: ['A full extension of the pushing leg, a clean return under the body and a smooth weight transfer. Small fixes here can add noticeable speed over a season.'],
        },
        {
          heading: 'Edges',
          paragraphs: ['Inside and outside edges control every turn, cut and pivot. Edge work is often what separates a fast straight-line skater from a player who is hard to check.'],
        },
        {
          heading: 'Crossovers and turns',
          paragraphs: ['Forward and backward crossovers build speed through turns. Tight turns let players change direction with the puck while keeping speed.'],
        },
        {
          heading: 'Starts, stops and transitions',
          paragraphs: ['Explosive first steps, two-foot and one-foot stops, and pivots from forwards to backwards and back again. These are the movements that win races to the puck and keep defenders in front of attackers.'],
        },
        {
          heading: 'Backward skating',
          paragraphs: ['Essential for defenders and important for every player, backward skating relies on C-cuts, crossovers and a strong, balanced stance.'],
        },
      ],
    },
    {
      heading: 'Benefits of Power Skating for Hockey Players',
      paragraphs: [
        'The most obvious benefit is speed, but it is not the only one. Better skating improves almost every part of a player’s game.',
      ],
      bullets: [
        'Efficiency: players use less energy per stride and last longer through shifts and games',
        'Agility: better edges and turns make players harder to check and easier to get open',
        'Puck protection: a lower, more balanced stance keeps players on their feet in battles',
        'Confidence: players who trust their skating are more willing to attack and take space',
        'Injury resilience: good mechanics and balance may reduce awkward falls and collisions',
      ],
    },
    {
      heading: 'Does My Child Need Power Skating?',
      paragraphs: [
        'Not every player needs a dedicated power skating program, but almost every player benefits from skating work. The question is less whether to work on skating and more how, and how much, given everything else on a hockey family’s calendar. A few signs that skating should be a priority: your child is regularly beaten to loose pucks, falls more than teammates in battles, struggles to skate backwards, or gets tired faster than others late in games.',
        'Age matters too. The years from roughly U9 to U13 are a strong window for building skating habits, because players are coordinated enough to learn complex movements and young enough that bad habits are not yet locked in. Older players can still improve, but it usually takes more repetition to change ingrained mechanics.',
        'It is also worth asking your child’s coach. Team coaches see players in games every week and can usually tell you whether skating is holding a player back, or whether puck skills, positioning or confidence are the bigger priority right now.',
        'If your child is a competitive player in that age range, look for training that combines skating mechanics with puck skills and game situations, so improvements carry over into games.',
      ],
    },
    {
      heading: 'How to Choose a Power Skating Program',
      visuals: [
        {
          "type": "callout",
          "title": "Tip: watch before you register",
          "text": "Watch part of a session. Count how much time players spend moving versus waiting, and how often instructors give individual feedback."
        },
      ],
      paragraphs: [
        'Power skating in Toronto ranges from private lessons to large group programs, and prices, schedules and quality vary widely. Watching part of a session before you register is one of the best ways to judge a program: look at how much time players spend moving versus waiting, and how often instructors give individual feedback. When comparing options, ask:',
      ],
      bullets: [
        'How many skaters are on the ice per instructor? Smaller groups mean more feedback.',
        'Is there a clear progression from one session to the next, or does each session stand alone?',
        'Are players grouped by age and level?',
        'Does the program connect skating to puck skills and game situations, or only to drills?',
        'Do the session times and location work for your family over several weeks?',
      ],
    },
    {
      heading: 'Where Morning Skate Fits',
      visuals: [
        {
          type: 'table',
          title: 'Morning Skate at Canlan Etobicoke',
          columns: ['Age group', 'Days', 'Time', 'Sessions per block', 'Price per block'],
          rows: morningSkatePrograms.map((p) => [p.ageGroup, p.trainingDays, p.sessionTime, String(p.sessions), `$${p.priceCad.toFixed(2)} + HST`]),
          note: '60-minute sessions, 12–15 skaters, Select, A, AA and AAA. 1120 Martin Grove Road, Etobicoke.',
        },
      ],
      paragraphs: [
        'Morning Skate, the early-morning development program from Villani Sports Group, is not a stand-alone power skating program. Skating and edgework are built into every session, though, as part of our first development pillar, Foundations of Flow, and carried through transitions, odd-man rushes and battles.',
        'Sessions run in two-week blocks at Canlan Etobicoke for competitive U10–U13 players at the Select, A, AA and AAA levels, in groups of 12–15 skaters. If you want your child’s skating to improve in a game-speed context alongside puck skills and decision-making, Morning Skate is worth a look.',
      ],
      // TODO: if VSG launches a dedicated power skating program (Section C), update this section and link to it.
    },
  ],
  faqs: [
    {
      question: 'What age should kids start power skating?',
      answer: 'Once a child skates confidently and plays hockey, they can benefit. Many families focus on it between roughly U9 and U13, when skating habits are forming.',
    },
    {
      question: 'Is power skating the same as figure skating?',
      answer: 'No. Some techniques overlap, but power skating is designed specifically for hockey movements, equipment and game situations.',
    },
    {
      question: 'How long does it take to see results?',
      answer: 'It varies by player. Small technical changes can show up within a few sessions, but lasting habits come from repetition over time.',
    },
    {
      question: 'Do goalies need power skating?',
      answer: 'Goalies need skating work too, but their movements are different, so goalie-specific training is usually a better fit.',
    },
    {
      question: 'Does Morning Skate include power skating?',
      answer: 'Skating and edgework are built into every Morning Skate session, combined with puck skills and game situations.',
    },
  ],
  cta: {
    title: 'Build Skating That Shows Up in Games',
    subtitle: 'Morning Skate combines skating, puck skills and game situations for U10–U13 players.',
    buttonLabel: 'View Morning Skate',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/news/power-skating-drills', '/hockey-skills-training-toronto', '/u10-u11-hockey-training'),
};

export default article;
