import type { ArticleContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const article: ArticleContent = {
  path: '/news/power-skating-drills',
  title: 'Power Skating Drills for Young Hockey Players | VSG',
  description:
    'Power skating drills for young hockey players: stance, stride, edges, crossovers, stops and transitions, with coaching tips for parents. Try them on ice.',
  h1: 'Power Skating Drills for Young Players',
  datePublished: '2026-12-18',
  summary:
    'Skating is the foundation of every other hockey skill. These power skating drills help young players build a stronger stride, sharper edges and quicker transitions, with tips on what to watch for.',
  intro: [
    'Power skating drills are among the most valuable things a young hockey player can practise. A player who skates well arrives first, recovers faster and has more time with the puck. A player who struggles to skate spends every shift catching up, no matter how good their hands are.',
    'The drills below are suitable for most players aged about 9 to 13 who already skate confidently. They are grouped by skill: stance and balance, forward stride, edges, crossovers and turns, starts and stops, and transitions. Each one includes what to focus on, so parents and volunteer coaches can give useful feedback. Always skate with a coach or supervisor present, wear full equipment, and follow your rink’s rules for public or private ice.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Power skating drills", description: "Power skating drills for stance, stride, edges, crossovers and transitions." },
  sections: [
    {
      heading: 'Power Skating Drills for Stance and Balance',
      paragraphs: [
        'Good skating starts with a strong athletic stance: knees bent, back fairly straight, chest up, head up and weight over the balls of the feet. Many young players skate too upright, which shortens the stride and makes them easy to knock over.',
      ],
      subsections: [
        {
          heading: 'Knee-bend glides',
          paragraphs: ['Players push off and glide the length of the ice on two feet in a deep stance, stick held out in front with both hands. Focus: knees bent over the toes, eyes up, no bouncing. Progress by gliding on one foot, then the other.'],
        },
        {
          heading: 'Two-foot hops',
          paragraphs: ['While gliding in a low stance, players hop a few centimetres off the ice and land softly on both skates, then repeat across the zone. Focus: landing with bent knees and staying balanced. This builds the ankle and knee strength that supports a powerful stride.'],
        },
        {
          heading: 'One-foot balance holds',
          paragraphs: ['From a glide, players lift one skate and hold the balance for a count of five before switching. Focus: a stable upper body and a bent supporting knee. This builds the balance needed for every stride and turn.'],
        },
      ],
    },
    {
      heading: 'Forward Stride Drills',
      paragraphs: [
        'An efficient stride uses full leg extension, a push to the side rather than straight back, and a quick return of the skate under the body.',
      ],
      subsections: [
        {
          heading: 'Full-extension strides',
          paragraphs: ['Players skate the length of the ice slowly, focusing on pushing each leg out fully until the knee locks, then bringing it back under the hips. Focus: full extension, toe flick at the end of the push, and a smooth weight transfer.'],
        },
        {
          heading: 'Stride with stick on knees',
          paragraphs: ['Players hold the stick horizontally across the front of the knees while striding. If the stick rises, the player is standing up. Focus: staying low through every stride.'],
        },
        {
          heading: 'Crossover starts',
          paragraphs: ['From a standing position sideways to the direction of travel, players open with a crossover step and drive into a sprint. Focus: the first push comes from the back leg, and the first three steps are short and quick before lengthening out.'],
        },
        {
          heading: 'Resisted strides',
          paragraphs: ['In pairs, one player gently holds the other’s stick from behind while the front player strides forward. Focus: driving with the legs and keeping knees bent. Keep resistance light and controlled.'],
        },
      ],
    },
    {
      heading: 'Edge Work Drills',
      paragraphs: [
        'Inside and outside edges control every turn, cut and pivot. Strong edges are often what make a player hard to check.',
      ],
      subsections: [
        {
          heading: 'Inside and outside edge glides',
          paragraphs: ['Players glide on one foot along a line, leaning onto the inside edge to carve a gentle curve, then switching to the outside edge. Focus: a bent knee and a quiet upper body.'],
        },
        {
          heading: 'C-cuts',
          paragraphs: ['Forwards and backwards, players push in a C-shape with one skate while gliding on the other, then switch. Focus: a full C-shaped push and staying low. C-cuts are the foundation of backward skating.'],
        },
        {
          heading: 'Slaloms',
          paragraphs: ['Players weave through a line of pylons using edges only, without striding. Focus: shifting weight from edge to edge and keeping shoulders level.'],
        },
      ],
    },
    {
      heading: 'Crossover, Turn and Stop Drills',
      paragraphs: [
        'Crossovers generate speed through turns, while tight turns and stops let players change direction without losing time.',
      ],
      subsections: [
        {
          heading: 'Circle crossovers',
          paragraphs: ['Using a faceoff circle, players skate forward crossovers in both directions. Focus: a full push from the outside leg and a push underneath from the inside leg. Progress to backward crossovers.'],
        },
        {
          heading: 'Tight turns around pylons',
          paragraphs: ['Players skate to a pylon, turn tightly around it on their edges and accelerate away. Focus: inside knee bent, inside shoulder down and eyes up through the turn.'],
        },
        {
          heading: 'One-foot stops',
          paragraphs: ['Players skate at moderate speed and stop on their outside foot only, then on their inside foot, alternating directions. Focus: weight over the stopping skate and a deep knee bend. One-foot stops help players stop and change direction in tight spaces.'],
        },
        {
          heading: 'Stop and start lines',
          paragraphs: ['Players sprint from the goal line to the blue line, stop facing the same direction each time, and sprint back. Alternate the direction of the stop. Focus: two-foot stops with both knees bent, then an explosive first three steps.'],
        },
      ],
    },
    {
      heading: 'Transition Drills',
      paragraphs: [
        'Transitions, switching between forwards and backwards, are essential for defenders and valuable for every player.',
      ],
      subsections: [
        {
          heading: 'Pivot lines',
          paragraphs: ['Players skate forward to a line, pivot to backwards without stopping, skate backwards to the next line and pivot forward again. Focus: opening the hips and keeping speed through the pivot.'],
        },
        {
          heading: 'Backward stride with C-cuts',
          paragraphs: ['Players skate backwards the length of the ice using alternating C-cuts, keeping their stick on the ice in front of them as if defending. Focus: sit down into the stance, keep the chest up and avoid swaying side to side. Strong backward skating is essential for defenders and helps every player track the play.'],
        },
        {
          heading: 'Mohawk turns',
          paragraphs: ['With heels pointed towards each other, players open their hips and turn from forwards to backwards in one smooth motion. Focus: balance and staying low. This is an advanced drill; take it slowly.'],
        },
      ],
    },
    {
      heading: 'Making Drills Count',
      visuals: [
        {
          "type": "table",
          "title": "Drill summary",
          "columns": [
            "Skill area",
            "Drills in this article"
          ],
          "rows": [
            [
              "Stance and balance",
              "Knee-bend glides, two-foot hops, one-foot balance holds"
            ],
            [
              "Forward stride",
              "Full-extension strides, stride with stick on knees, crossover starts, resisted strides"
            ],
            [
              "Edge work",
              "Inside and outside edge glides, C-cuts, slaloms"
            ],
            [
              "Crossovers, turns and stops",
              "Circle crossovers, tight turns around pylons, one-foot stops, stop and start lines"
            ],
            [
              "Transitions",
              "Pivot lines, backward stride with C-cuts, Mohawk turns"
            ]
          ]
        },
      ],
      paragraphs: [
        'Technique comes first. Run each drill slowly until it looks right, then add speed, then add a puck. Short, focused sets work better than long, tired ones; when form breaks down, rest.',
        'Mix the order. Rotating drills keeps players engaged and makes them apply technique in slightly different situations, which helps it stick. A few minutes of edge work at the start of every practice is worth more than one long skating session a month.',
        'Use the whole body. Many skating problems start above the knees: a head that drops, shoulders that swing or arms that cross the body. Ask players to keep their eyes up and their upper body quiet.',
        'Finally, connect skating to the game. Drills are a starting point. Players improve fastest when new skating habits are tested with a puck, a defender and a decision. That is the approach we take in Morning Skate, where skating and edgework sit inside continuous flow drills, transitions and odd-man rushes rather than on their own.',
      ],
      // TODO: if VSG launches a dedicated power skating program (Section C), link to it here.
    },
  ],
  faqs: [
    {
      question: 'How often should kids do power skating drills?',
      answer: 'Short, focused sessions once or twice a week work well for most players, alongside their regular team schedule.',
    },
    {
      question: 'Can players do these drills during public skating?',
      answer: 'Only where rink rules allow. Most public skates do not permit drills, pucks or sticks, so use team or private ice.',
    },
    {
      question: 'What is the most important power skating skill?',
      answer: 'A strong, low stance. Almost every other skating skill depends on good knee bend and balance.',
    },
    {
      question: 'Does Morning Skate teach these skills?',
      answer: 'Skating and edgework are built into every Morning Skate session, combined with puck skills and game situations.',
    },
  ],
  cta: {
    title: 'Put Skating to Work at Game Speed',
    subtitle: 'Morning Skate builds skating into puck skills and game situations for U10–U13 players.',
    buttonLabel: 'View Morning Skate',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/news/what-is-power-skating', '/news/hockey-skills-drills', '/u10-u11-hockey-training'),
};

export default article;
