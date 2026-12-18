// Labels and one-line descriptions for the "Related pages" cards. Edit wording here.
import type { RelatedLink } from '@/lib/seo';

const links: Record<string, Omit<RelatedLink, 'href'>> = {
  // existing pages
  '/morning-skate': { label: 'Morning Skate', description: 'Dates, pricing and registration for our early-morning U10–U13 program.' },
  '/what-we-do': { label: 'What We Do', description: 'The full VSG sponsorship service suite, from strategy to renewals.' },
  '/contact': { label: 'Contact VSG', description: 'Talk to Villani Sports Group about sponsorship or a partnership.' },

  // training
  '/hockey-training-etobicoke': { label: 'Youth Hockey Training in Etobicoke', description: 'Small-group U10–U13 training at Canlan Etobicoke.' },
  '/hockey-training-toronto': { label: 'Hockey Training in Toronto', description: 'Early-morning development for Toronto families with competitive players.' },
  '/youth-hockey-development-program': { label: 'Youth Hockey Development Program', description: 'How our two-week, pillar-based curriculum is built.' },
  '/hockey-skills-training-toronto': { label: 'Hockey Skills Training', description: 'Skating, puck skills, passing and shooting at game speed.' },
  '/hockey-clinics-toronto': { label: 'Hockey Clinics & Lessons', description: 'Short, focused training blocks instead of one-off clinics.' },
  '/aaa-hockey-training': { label: 'AAA, AA & A Hockey Training', description: 'High-tempo, small-group training for rep players.' },
  '/u10-u11-hockey-training': { label: 'U10 & U11 Hockey Training', description: 'Four sessions, four development pillars for younger players.' },
  '/u12-u13-hockey-training': { label: 'U12 & U13 Hockey Training', description: 'Six sessions, six pillars for older minor hockey players.' },
  '/hockey-training-mississauga': { label: 'Hockey Training near Mississauga', description: 'Training in west Etobicoke for Mississauga families.' },

  // sponsorship
  '/hockey-sponsorship-packages': { label: 'Hockey Sponsorship Packages', description: 'How tiered, category-exclusive packages are put together.' },
  '/hockey-advertising': { label: 'Hockey Advertising in Toronto', description: 'Reach hockey families across the GTA through one partner.' },
  '/rink-board-advertising': { label: 'Rink Board Advertising', description: 'Where rink boards fit inside a full sponsorship program.' },
  '/hockey-sponsorship-toronto': { label: 'Hockey Sponsorship in Toronto', description: 'Sponsorship opportunities across Toronto hockey.' },
  '/sponsor-a-hockey-team': { label: 'Sponsor a Hockey Team', description: 'Why league-level sponsorship beats one-team deals.' },
  '/minor-hockey-sponsorship': { label: 'Minor Hockey Sponsorship', description: 'Youth sports sponsorship built for hockey families.' },
  '/corporate-hockey-sponsorship': { label: 'Corporate Hockey Sponsorship', description: 'Platform-level programs for national and regional brands.' },
  '/sports-marketing-agency-toronto': { label: 'Sports Marketing Agency', description: 'A Toronto agency focused only on hockey sponsorship.' },
  '/hockey-sponsorship-etobicoke': { label: 'Hockey Sponsorship in Etobicoke', description: 'Local sponsorship opportunities close to home.' },
  '/junior-a-hockey-sponsorship': { label: 'Junior A Hockey Sponsorship', description: 'Sponsoring Junior A hockey across Ontario.' },
  '/sponsorship-for-hockey-associations': { label: 'Sponsorship Sales for Associations', description: 'Let VSG sell and manage your sponsorship program.' },

  // articles
  '/news/hockey-sponsorship-package-examples': { label: 'Sponsorship Package Examples', description: 'Sample tiers and what each one includes.' },
  '/news/hockey-fundraising-ideas': { label: 'Hockey Fundraising Ideas', description: 'Fundraising ideas for teams and associations.' },
  '/news/what-is-power-skating': { label: 'What Is Power Skating?', description: 'A plain-language guide for hockey parents.' },
  '/news/how-to-get-sponsors-for-a-hockey-team': { label: 'How to Get Sponsors', description: 'A step-by-step guide to landing hockey sponsors.' },
  '/news/minor-hockey-canada-stats': { label: 'Minor Hockey by the Numbers', description: 'Players, rinks and family spending in Canada.' },
  '/news/junior-a-hockey-ontario': { label: 'Junior A Hockey in Ontario', description: 'How Ontario Junior A hockey is organized.' },
  '/news/hockey-sponsorship-letter-template': { label: 'Sponsorship Letter Template', description: 'A letter and proposal outline you can adapt.' },
  '/news/power-skating-drills': { label: 'Power Skating Drills', description: 'Skating drills for young players.' },
  '/news/hockey-skills-drills': { label: 'Hockey Skills Drills', description: 'Skills drills for U10–U13 players.' },
  '/news/sports-sponsorship-roi': { label: 'Sports Sponsorship ROI', description: 'What hockey sponsors actually get back.' },
};

export function related(...hrefs: string[]): RelatedLink[] {
  return hrefs.map((href) => {
    const l = links[href];
    if (!l) throw new Error(`No related-link entry for ${href}`);
    return { href, ...l };
  });
}
