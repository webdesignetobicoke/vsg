import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-training-toronto',
  title: 'Hockey Training in Toronto for U10–U13 Players | VSG',
  description:
    'Toronto hockey training for competitive U10–U13 players: small groups, two-week blocks, early-morning ice at Canlan Etobicoke. Check dates and sign up.',
  h1: 'Hockey Training in Toronto',
  eyebrow: 'Morning Skate · Toronto',
  heroSubtitle: 'Structured, high-tempo development for Toronto’s competitive U10–U13 players, before the school day starts.',
  intro: [
    'Toronto hockey training comes in every shape: private lessons, weekend clinics, summer camps and full-season academies. Morning Skate fills a different gap. It is a short, structured block of early-morning ice for competitive U10–U13 players who want more quality reps during the season without giving up evenings and weekends that already belong to their team.',
    'Run by Villani Sports Group, an Etobicoke-based hockey company, Morning Skate brings players together at Canlan Etobicoke in groups of 12–15 skaters. Sessions are 60 minutes, blocks last two weeks, and every block follows the same proven curriculum with fresh drills.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey training in Toronto", description: "Early-morning, small-group hockey training for competitive U10–U13 players from across Toronto." },
  sections: [
    {
      heading: 'Toronto Hockey Training That Fits a Competitive Schedule',
      paragraphs: [
        'Most competitive families in Toronto already juggle practices, games and tournaments across the city. Adding another evening commute on the Gardiner or the 401 is rarely realistic. Training before school uses time that is usually empty, and players arrive at their regular practices later in the week with skills that are fresh in their legs and hands.',
        'Because each block is only two weeks long, you can fit Morning Skate around your team’s calendar. Book a block during a lighter stretch of the season, skip one during tournament weekends, and return when it suits your family.',
      ],
    },
    {
      heading: 'Built Around Game-Speed Execution',
      paragraphs: [
        'Hockey training in Toronto often splits skills into separate stations. Our approach links them. Players move through continuous flow drills where skating, puck handling, passing and shooting happen together, at speed, under light pressure. The goal is to build the hockey IQ and decision-making that show up on game day, not just clean reps in an empty lane.',
        'Sessions progress from foundations of flow to transitions and regroups, offensive execution, odd-man rushes and competitive battles. Older players add more layers, including complete game-flow sequences that bring every pillar together.',
      ],
    },
    {
      heading: 'Getting to Canlan Etobicoke from Across Toronto',
      paragraphs: [
        'Morning Skate runs at Canlan Etobicoke, 1120 Martin Grove Road, in the city’s west end. Families from Etobicoke, York and the west side of the old city tend to have the shortest drive, and families from midtown and North York often find the early hour keeps traffic light.',
        'If you are coming from farther east, try a test drive at the same time of day before your first session so you know exactly how long the trip takes.',
      ],
      // TODO: add a line on typical drive times or transit options if you want to (verify before publishing).
    },
    {
      heading: 'How Our Hockey Training Compares',
      paragraphs: [
        'Hockey training in Ontario ranges from one-on-one coaching to large group camps. Each has a place. Private lessons give attention but can be expensive per hour of ice. Large camps give volume but less individual feedback. Morning Skate sits between the two: small enough for coaches to correct details, large enough to run real game situations such as 2-on-1s and 3-on-2s.',
      ],
      bullets: [
        'Small groups: 12–15 skaters per session',
        'Competitive players only: Select, A, AA and AAA',
        'Two age streams: U10/U11 and U12/U13',
        'Clear pricing per block, with HST added at checkout',
        'Join any block: no season-long commitment',
      ],
    },
    {
      heading: 'What to Expect on Your First Morning',
      visuals: [
        {
          "type": "steps",
          "title": "Your first morning",
          "steps": [
            {
              "title": "Arrive ready",
              "text": "Dressed in full equipment, with a water bottle and a stick."
            },
            {
              "title": "Full hour on the ice",
              "text": "Step on at the start time and keep moving, with little standing in line."
            },
            {
              "title": "Quick feedback",
              "text": "Coaches give short, specific corrections between reps."
            },
            {
              "title": "Off to school",
              "text": "Pick up a tired, focused player in time for class."
            }
          ]
        },
      ],
      paragraphs: [
        'The first session of a block sets the tone. Players arrive dressed and ready, step on at the start time and stay moving for the full hour. There is very little standing in line: with 12–15 skaters, drills are designed so that most players are working at once, and coaches give quick, specific feedback between reps rather than long chalk talks.',
        'For parents, the morning is straightforward. Drop off, grab a coffee, and pick up a tired, focused player in time for school. Many families find that the early start becomes part of the routine within a session or two.',
        'Bring full equipment, a water bottle and a stick your player is comfortable shooting with. If your child is new to early ice, an earlier bedtime the night before makes a real difference to how much they get out of the session.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is Morning Skate only for players who live in Etobicoke?',
      answer: 'No. Players come from across Toronto and nearby cities. Sessions are held at Canlan Etobicoke, so plan your drive around that location.',
    },
    {
      question: 'What time do sessions start?',
      answer: 'Session times differ by age group and are listed on the Morning Skate page. Both age groups train early in the morning, before the school day.',
    },
    {
      question: 'Does my child need to be on a rep team?',
      answer: 'Morning Skate is designed for competitive players at the Select, A, AA or AAA level, so the pace and drills match that level of play.',
    },
    {
      question: 'Do you offer private hockey lessons?',
      answer: 'Morning Skate is a small-group program. Small groups let us run game situations that are hard to recreate in a private lesson.',
    },
  ],
  cta: {
    title: 'Train Before the City Wakes Up',
    subtitle: 'Choose your age group, pick a block and reserve a spot online.',
    buttonLabel: 'Register for Morning Skate',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/hockey-training-etobicoke', '/hockey-skills-training-toronto', '/aaa-hockey-training'),
  service: {
    name: 'Hockey Training in Toronto',
    serviceType: 'Youth hockey training',
    areaServed: ['Toronto', 'Etobicoke'],
    audience: 'Parents of competitive U10–U13 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
