import type { LandingPageContent } from '@/lib/seo';
import { morningSkatePrograms } from '@/content/morningSkate';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-training-mississauga',
  title: 'Hockey Training near Mississauga | Etobicoke Rink | VSG',
  description:
    'Hockey training for Mississauga families, just across the border at Canlan Etobicoke. Small-group U10–U13 blocks before school. View dates and register.',
  h1: 'Hockey Training near Mississauga',
  eyebrow: 'Morning Skate · Mississauga',
  heroSubtitle: 'Small-group U10–U13 development at Canlan Etobicoke, a short drive from Mississauga.',
  intro: [
    'Hockey training Mississauga families can fit in before school, in a small group, with a clear curriculum, is harder to find than it should be. Morning Skate runs just across the city line at Canlan Etobicoke, which makes it a practical option for Mississauga families with competitive U10–U13 players.',
    'We are upfront about the location: Morning Skate is not held in Mississauga. Our rink is in north Etobicoke, at 1120 Martin Grove Road. For many families in the east and north of Mississauga, the drive is comparable to crossing their own city at rush hour, and at the early hours we train, traffic is usually lighter.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey training for Mississauga players", description: "Early-morning hockey training at Canlan Etobicoke, a short drive from Mississauga." },
  sections: [
    {
      heading: 'Hockey Training Mississauga Players Can Reach Before School',
      paragraphs: [
        'Families from Malton, Meadowvale, Streetsville, Erin Mills, Cooksville and Port Credit play across the GTA for rep hockey already, so crossing into Etobicoke for training is a familiar trip. Canlan Etobicoke sits near the Mississauga border and is reachable using the main highways that link the two cities.',
        'Before your first block, do a trial drive at the same time of day as your player’s session. Knowing the real travel time makes early mornings much less stressful.',
        'Carpooling is common for early ice. If two or three players from the same Mississauga team register for the same block, families can share the drive and take turns, which makes three early mornings a week far more manageable.',
      ],
      // TODO: verify the neighbourhood list and add typical drive times from Mississauga if you want them on the page.
    },
    {
      heading: 'Why Mississauga Families Choose Early-Morning Training',
      paragraphs: [
        'Evening ice in the GTA is crowded and often means late nights on school days. Morning Skate uses the hour before school, when your player is fresh and the rest of the day stays free for homework, team practice and family time.',
        'Blocks are only two weeks long, so you can try one and see how the commute and the early start work for your family before committing to more.',
      ],
    },
    {
      heading: 'Hockey Training Near Me: What the Program Includes',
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
        'Whether you live in Etobicoke or Mississauga, the program is the same. Competitive U10–U13 players train in groups of 12–15 skaters through 60-minute, high-tempo sessions built on clear development pillars.',
      ],
      bullets: [
        'U10/U11: four sessions on Monday and Wednesday mornings, four development pillars',
        'U12/U13: six sessions on Monday, Wednesday and Thursday mornings, six development pillars',
        'Skating, puck skills, transitions, zone entries, odd-man rushes and battles',
        'For Select, A, AA and AAA players',
      ],
    },
    {
      heading: 'Training Alongside Players from Across the West GTA',
      paragraphs: [
        'One quiet benefit of training at a rink between two cities is the mix of players. Mississauga players skate alongside players from Etobicoke and the rest of Toronto, which means new faces, new styles and a different level of competition from their own team practice.',
        'For players who might one day try out for teams outside their home association, getting comfortable with unfamiliar teammates and a fast, demanding environment is valuable experience.',
      ],
    },
    {
      heading: 'How to Sign Up from Mississauga',
      paragraphs: [
        'Registration is the same for every family. Go to the Morning Skate page, pick your age group and block, fill in the player form and pay online. Prices are per block with HST added at checkout, and your spot is held once payment is complete.',
      ],
    },
    {
      heading: 'Questions to Ask Any Training Program',
      paragraphs: [
        'Whether you choose Morning Skate or a program closer to home, a few questions will tell you a lot. How many players are on the ice with one coach? Is there a written curriculum, or does each session depend on who shows up? Is the group made up of players at a similar level? And can you book a short block, or are you locked into a full season?',
        'We built Morning Skate to have clear answers to each of those: 12–15 skaters, a defined set of pillars for each age group, competitive players only, and two-week blocks you book one at a time.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is Morning Skate held in Mississauga?',
      answer: 'No. All sessions are at Canlan Etobicoke, 1120 Martin Grove Road, Etobicoke, close to the Mississauga border.',
    },
    {
      question: 'Can Mississauga Hockey League or other Peel players register?',
      answer: 'Yes. Any competitive U10–U13 player at the Select, A, AA or AAA level can register, whichever association they play for.',
    },
    {
      question: 'How early do sessions start?',
      answer: 'Times differ by age group and are listed on the Morning Skate page. Both groups finish with time to get to school.',
    },
    {
      question: 'Is there a discount for travelling from Mississauga?',
      answer: 'No. Pricing is the same for every family and is listed per block on the Morning Skate page.',
    },
  ],
  cta: {
    title: 'Worth the Short Drive',
    subtitle: 'See dates and availability for Morning Skate at Canlan Etobicoke.',
    buttonLabel: 'View Morning Skate',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/hockey-training-etobicoke', '/hockey-training-toronto', '/u10-u11-hockey-training'),
  service: {
    name: 'Hockey Training near Mississauga',
    serviceType: 'Youth hockey training',
    areaServed: ['Mississauga', 'Etobicoke'],
    audience: 'Parents of competitive U10–U13 minor hockey players in Mississauga',
  },
  showMorningSkateFacts: true,
};

export default page;
