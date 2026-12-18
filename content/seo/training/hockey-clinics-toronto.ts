import type { LandingPageContent } from '@/lib/seo';
import { related } from '@/content/seo/links';

const page: LandingPageContent = {
  path: '/hockey-clinics-toronto',
  title: 'Hockey Clinics & Lessons in Toronto & Etobicoke | VSG',
  description:
    'Looking for ice hockey lessons in Toronto? Morning Skate offers two-week, small-group blocks for U10–U13 players at Canlan Etobicoke. Book a block today.',
  h1: 'Hockey Clinics & Lessons in Toronto',
  eyebrow: 'Clinics & Lessons · Morning Skate',
  heroSubtitle: 'More than a one-day clinic: short, structured blocks of small-group ice for competitive U10–U13 players.',
  intro: [
    'Parents searching for ice hockey lessons in Toronto usually find two options: a one-day clinic that is fun but hard to build on, or a season-long commitment that does not fit a busy rep schedule. Morning Skate sits in between. Each block is a short series of small-group lessons over two weeks, with a clear curriculum that builds from the first session to the last.',
    'Run by Villani Sports Group at Canlan Etobicoke, Morning Skate is for competitive U10–U13 players at the Select, A, AA and AAA levels. Groups have 12–15 skaters, sessions last 60 minutes and every block can be booked on its own.',
  ],
  // Add the YouTube ID (the part after watch?v=) and upload date to show the video.
  video: { youtubeId: undefined, title: "Hockey clinics and lessons in Toronto", description: "How small-group training blocks compare with one-day hockey clinics." },
  sections: [
    {
      heading: 'Ice Hockey Lessons That Build Week to Week',
      paragraphs: [
        'The weakness of a one-off clinic is that nothing connects it to what comes next. In a Morning Skate block, each lesson is designed around a development pillar and carries forward what came before. U10/U11 players complete four sessions; U12/U13 players complete six.',
        'Players leave the final session having worked through the whole sequence: skating and puck skills, transitions, offensive play, odd-man situations and competitive battles.',
      ],
    },
    {
      heading: 'Hockey Clinics vs Small-Group Blocks',
      visuals: [
        {
          "type": "table",
          "title": "One-day clinic vs a Morning Skate block",
          "columns": [
            "",
            "One-day clinic",
            "Morning Skate block"
          ],
          "rows": [
            [
              "Format",
              "A single session or day",
              "A two-week block of 4 or 6 sessions"
            ],
            [
              "Curriculum",
              "One day of drills",
              "A defined progression across the block"
            ],
            [
              "Rink and time",
              "Varies",
              "Same rink and time slot every session"
            ],
            [
              "Group size",
              "Varies",
              "12–15 skaters"
            ],
            [
              "Commitment",
              "One day",
              "One block at a time, no full season"
            ]
          ]
        },
      ],
      paragraphs: [
        'Hockey clinics in Toronto are a great way to try something new or spend a holiday on the ice. If you are looking for development during the season, consider what a block offers instead.',
      ],
      bullets: [
        'Consistency: the same rink and time slot for every session of the block',
        'Progression: a defined curriculum instead of a single day of drills',
        'Attention: 12–15 skaters, so coaches can correct individual technique',
        'Flexibility: book one block or several, with no full-season commitment',
      ],
    },
    {
      heading: 'Shooting, Skating and Everything Between',
      paragraphs: [
        'Some families look specifically for hockey shooting clinics in Toronto. Shooting is part of every Morning Skate block, but we train it the way it happens in games: off the rush, after a pass, in tight at the net and under pressure. A strong shot matters most when a player can get it off quickly while moving.',
        'The same applies to skating. Edgework and stride work are built into flow drills so players learn to skate with the puck and with their heads up, not just around cones.',
        'Passing gets the same treatment. Players work on giving and receiving passes in motion, on both forehand and backhand, because a shot or a zone entry is only as good as the pass that sets it up.',
      ],
    },
    {
      heading: 'Hockey Lessons Near Me in the West End',
      paragraphs: [
        'If you are searching for hockey lessons near me from Etobicoke, the Kingsway, Long Branch or nearby parts of Mississauga, Canlan Etobicoke at 1120 Martin Grove Road is likely one of your closer rinks. Early start times mean lighter traffic on the way in and plenty of time to get to school afterwards.',
        'Players who live farther afield across Toronto also make the trip, especially families who want a structured early-morning option during the season.',
        'Early lessons also leave evenings free. Rather than adding another weeknight drive on top of team practice, your player trains while most of the city is still asleep, then carries on with a normal school day and evening.',
      ],
    },
    {
      heading: 'Kids Hockey Lessons for Competitive Players',
      paragraphs: [
        'Morning Skate is not a learn-to-skate or house-league program. Kids hockey lessons at this level assume players already skate confidently and play competitive minor hockey. That lets us keep the tempo high and spend time on the decisions and details that separate good players from great ones.',
        'If your child is just starting out, a learn-to-play program through your local association is the right first step. When they are ready for competitive hockey, Morning Skate will be here.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are these hockey clinics or a regular program?',
      answer: 'They are short, structured blocks. Each block runs over two weeks and follows a set curriculum, so it is more connected than a one-day clinic.',
    },
    {
      question: 'Do you run hockey shooting clinics in Toronto?',
      answer: 'Shooting is trained in every block as part of game-like drills, including shooting off the rush and finishing at the net.',
    },
    {
      question: 'Can beginners sign up for lessons?',
      answer: 'Morning Skate is for competitive Select, A, AA and AAA players. Beginners should start with a learn-to-play program.',
    },
    {
      question: 'How do I book a block of lessons?',
      answer: 'Choose your age group and block on the Morning Skate page, complete the form and pay online to confirm your spot.',
    },
  ],
  cta: {
    title: 'Book a Block of Lessons',
    subtitle: 'Small groups, two-week blocks and early-morning ice at Canlan Etobicoke.',
    buttonLabel: 'View Morning Skate',
    buttonHref: '/morning-skate',
  },
  related: related('/morning-skate', '/hockey-skills-training-toronto', '/hockey-training-toronto', '/hockey-training-etobicoke'),
  service: {
    name: 'Hockey Clinics & Lessons',
    serviceType: 'Ice hockey lessons',
    areaServed: ['Toronto', 'Etobicoke'],
    audience: 'Parents of competitive U10–U13 minor hockey players',
  },
  showMorningSkateFacts: true,
};

export default page;
