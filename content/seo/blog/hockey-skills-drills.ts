import type { ArticleContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const article: ArticleContent = {
  path: '/news/hockey-skills-drills',
  title: 'Hockey Skills Drills for U10–U13 Players | VSG',
  description:
    'Hockey skills drills for U10–U13 players: puck handling, passing, shooting, transitions and battles, with coaching points. Try them, then see our program.',
  h1: 'Hockey Skills Drills for U10–U13 Players',
  datePublished: '2026-12-18',
  summary:
    'The best hockey skills drills look like the game: players moving, deciding and executing under pressure. Here are drills for U10–U13 players, grouped by skill, with coaching points for each.',
  intro: [
    'Hockey skills drills are most useful when they transfer to games. Stickhandling through pylons builds hands, but games are played against opponents, at speed, with teammates moving around you. The ice hockey skills drills below start simple and build towards game-like situations, which is how players between U10 and U13 learn fastest.',
    'They are grouped into five areas: puck handling, passing, shooting, transitions and odd-man play, and battles and small-area games. Each drill includes key coaching points. They suit team practices, extra ice with a few players, or skills sessions run by volunteer coaches. Adjust distances and speed to your players’ level, and always have a coach supervising.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey skills drills", description: "Hockey skills drills for puck handling, passing, shooting, transition and battles." },
  sections: [
    {
      heading: 'Puck Handling Hockey Skills Drills',
      paragraphs: [
        'Good puck handling lets players protect the puck, beat defenders and make plays with their heads up.',
      ],
      subsections: [
        {
          heading: 'Figure-eight pylons',
          paragraphs: ['Set two pylons a few metres apart. Players skate figure-eights around them while handling the puck, switching from forehand to backhand through each turn. Coaching points: soft hands, puck in front of the body, eyes up between turns.'],
        },
        {
          heading: 'Wide-narrow dekes',
          paragraphs: ['Skating the length of the ice, players alternate between wide dribbles, reaching as far as they can on each side, and quick, narrow dribbles in front of their skates. Coaching points: keep the feet moving, change rhythm deliberately.'],
        },
        {
          heading: 'Toe drags',
          paragraphs: ['Players practise pulling the puck across their body with the toe of the blade, then pushing it back out, first standing still and then while skating. Coaching points: cup the puck with the blade and keep the move close to the body. Toe drags are a building block for beating a defender’s stick.'],
        },
        {
          heading: 'Heads-up handling',
          paragraphs: ['A coach stands at the far end holding up a number of fingers. Players stickhandle towards the coach and call out the number. Coaching points: feel the puck instead of watching it.'],
        },
      ],
    },
    {
      heading: 'Passing Drills',
      paragraphs: [
        'Accurate, well-timed passes keep possession and create chances. Players should pass and receive on both forehand and backhand, and while moving.',
      ],
      subsections: [
        {
          heading: 'Partner passing on the move',
          paragraphs: ['Pairs skate the length of the ice side by side, passing back and forth. Coaching points: lead the partner with the pass, cushion the puck on reception, and keep the stick on the ice as a target.'],
        },
        {
          heading: 'Give-and-go',
          paragraphs: ['A player passes to a coach or teammate standing still, skates past them and receives the return pass in stride. Coaching points: accelerate after the pass and present a target.'],
        },
        {
          heading: 'Saucer passes over a stick',
          paragraphs: ['Pairs pass to each other over a stick laid flat on the ice between them. Coaching points: open the blade slightly and roll the puck off the heel to toe so it lands flat. Saucer passes get the puck through sticks in games.'],
        },
        {
          heading: 'Triangle passing',
          paragraphs: ['Three players form a triangle and move the puck quickly with one-touch passes, then rotate positions. Coaching points: open body position, quick decisions, accurate tape-to-tape passes.'],
        },
      ],
    },
    {
      heading: 'Shooting Drills',
      paragraphs: [
        'In games, shots happen quickly, often off the rush or after a pass. Practise shooting in motion as well as standing still.',
      ],
      subsections: [
        {
          heading: 'Quick-release shooting',
          paragraphs: ['From the slot, players receive a pass and shoot within one second. Coaching points: get the puck off quickly, aim for corners, follow through towards the target.'],
        },
        {
          heading: 'Shooting off the rush',
          paragraphs: ['Players carry the puck from the neutral zone and shoot in stride from the top of the circle. Coaching points: change the shooting angle by pulling the puck in before releasing.'],
        },
        {
          heading: 'Backhand shots in close',
          paragraphs: ['Players skate across the top of the crease and shoot on the backhand. Coaching points: bottom hand low on the stick, weight transfer onto the front foot, and lifting the puck over the goalie’s pad.'],
        },
        {
          heading: 'Net drive and rebound',
          paragraphs: ['A player shoots from the point while a teammate drives to the net for a rebound or deflection. Coaching points: stick on the ice, eyes on the puck, keep battling at the net.'],
        },
      ],
    },
    {
      heading: 'Transition and Odd-Man Drills',
      paragraphs: [
        'Transitions turn defence into offence, and odd-man rushes are where many goals are scored. These drills build reads as well as skills.',
      ],
      subsections: [
        {
          heading: 'Regroup and attack',
          paragraphs: ['A coach dumps the puck to a defender, who passes up to a forward swinging through the neutral zone. The forward attacks the far end. Coaching points: support, timing and speed through the neutral zone.'],
        },
        {
          heading: '2-on-1 rushes',
          paragraphs: ['Two forwards attack one defender from the far blue line. Coaching points: the puck carrier attacks the defender’s inside shoulder, the support player stays wide with stick on the ice, and both decide between pass and shot at the last moment.'],
        },
        {
          heading: '3-on-2 rushes',
          paragraphs: ['Three forwards attack two defenders. Add a back-checker for older players. Coaching points: width, a driver to the net and a trailer high in the slot.'],
        },
      ],
    },
    {
      heading: 'Battle Drills and Small-Area Games',
      paragraphs: [
        'Battles and small-area games build puck protection, compete level and quick thinking in tight spaces, and players love them.',
      ],
      subsections: [
        {
          heading: 'Corner 1-on-1',
          paragraphs: ['A coach dumps the puck into the corner; two players race for it and battle to get a shot on net. Coaching points: body position, low centre of gravity, protecting the puck with the body.'],
        },
        {
          heading: 'Net-front battles',
          paragraphs: ['One attacker tries to establish position in front of the net while a defender works to move them out, as a coach shoots from the point. Coaching points: low stance, active stick and quick reaction to rebounds. Keep contact appropriate for the age group and league rules.'],
        },
        {
          heading: '3-on-3 cross-ice',
          paragraphs: ['Play 3-on-3 across one zone with small nets or a full net. Coaching points: move to open ice, support the puck carrier and transition quickly when possession changes.'],
        },
      ],
    },
    {
      heading: 'Coaching Tips for U10–U13',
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
              "Puck handling",
              "Figure-eight pylons, wide-narrow dekes, toe drags, heads-up handling"
            ],
            [
              "Passing",
              "Partner passing on the move, give-and-go, saucer passes over a stick, triangle passing"
            ],
            [
              "Shooting",
              "Quick-release shooting, shooting off the rush, backhand shots in close, net drive and rebound"
            ],
            [
              "Transition and odd-man",
              "Regroup and attack, 2-on-1 rushes, 3-on-2 rushes"
            ],
            [
              "Battles and small-area games",
              "Corner 1-on-1, net-front battles, 3-on-3 cross-ice"
            ]
          ]
        },
      ],
      paragraphs: [
        'Keep lines short and players moving. Every drill should be designed so most players are active at once. Keep explanations short too: show the drill quickly, run it, and correct while it is running.',
        'Use both sides. Young players naturally favour their forehand and their strong side. Build backhand passes, backhand shots and turns in both directions into every practice so weaknesses do not become habits as players move up to faster levels.',
        'Progress from simple to game-like within each practice: technique first, then speed, then a defender or a decision. End with a small-area game or battle so the practice finishes with competition and fun.',
        'These principles are the backbone of Morning Skate, VSG’s early-morning development program for competitive U10–U13 players at Canlan Etobicoke. Sessions follow clear development pillars, from foundations of flow to transitions, odd-man situations and complete game flow, in groups of 12–15 skaters.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What are the best hockey skills drills for kids?',
      answer: 'Drills that keep players moving and look like the game: puck handling in motion, passing on the move, quick-release shooting, odd-man rushes and small-area games.',
    },
    {
      question: 'How long should a skills drill last?',
      answer: 'Usually a few minutes. Short, intense drills keep focus high; move on before players tire and form breaks down.',
    },
    {
      question: 'Can these drills be done in a team practice?',
      answer: 'Yes. Most work with a full team if you run them in several stations or lanes at once.',
    },
    {
      question: 'Where can my child train these skills in Toronto?',
      answer: 'Morning Skate offers small-group skills training for competitive U10–U13 players at Canlan Etobicoke.',
    },
  ],
  cta: {
    title: 'Train These Skills at Game Speed',
    subtitle: 'Small groups, clear pillars and early-morning ice at Canlan Etobicoke.',
    buttonLabel: 'See Skills Training',
    buttonHref: '/hockey-skills-training-toronto',
  },
  related: related('/hockey-skills-training-toronto', '/morning-skate', '/news/power-skating-drills', '/youth-hockey-development-program'),
};

export default article;
