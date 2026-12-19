// Experience and achievements. Text in [brackets] is a placeholder. Replace it with your real details.
// Newest first. Each point: what you did, and what changed because of it.

export type ExperienceItem = {
  period: string;
  role: string;
  org: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "Aug 2026 — Now",
    role: "Marketing Director (Creative and Design)",
    org: "SIM IT Club · Singapore Institute of Management",
    points: [
      "Lead the design direction for club marketing materials, including recruitment and promotional content.",
    ],
  },
  {
    period: "Jan — Aug 2026",
    role: "Marketing Subcommittee",
    org: "SIM IT Club · Singapore Institute of Management",
    points: [
      "Managed the club's Instagram and LinkedIn accounts, including content scheduling and audience engagement.",
      "Designed event recap posts and wrote copy for social media and campaign materials.",
      "Worked with other student clubs to coordinate cross-promotion.",
    ],
  },
  {
    period: "Jan 2026",
    role: "GitHub Workshop Facilitator",
    org: "SIM IT Club · Singapore Institute of Management",
    points: ["Assisted participants with technical troubleshooting during the workshop."],
  },
];

export type Achievement = {
  date: string; // e.g. "Jun 2026"
  title: string;
  from: string; // who gave it, or the event
  text: string;
  link?: string; // "/projects/..." opens on this site; "https://..." opens in a new tab
};

// Newest first.
export const achievements: Achievement[] = [
  {
    date: "10 Dec 2026",
    title: "Supabase Builder Day · Participant",
    from: "Supabase",
    text: "Built Doodle Rush in under 90 minutes, a web app that gives players 30 seconds to draw a prompt. A new prompt appears every two minutes.",
    link: "https://doodle-rush-lovat.vercel.app",
  },
  {
    date: "25 Jun 2026",
    title: "Impetus Award",
    from: "SIM · Student Leaders Awards and Appreciation Night 2026",
    text: "Awarded in recognition of selfless commitment and contribution to a vibrant campus life at SIM.",
  },
  {
    date: "15 Apr 2026",
    title: "Design Excellence Award",
    from: "SIM IT Club · ITCamp Project Showcase",
    text: "Awarded for SIMplify, in recognition of delivering a clean, well-branded product with consistent and polished UI/UX design.",
    link: "/projects/simplify",
  },
  {
    date: "Mar 2026",
    title: "HackOMania 2026 · Participant",
    from: "Ahrefs \"AI for Good\" challenge",
    text: "Built Surebo? with my team, an AI web app that lets seniors paste a suspicious WhatsApp message and get an instant fact-check. I reviewed, refined and tested the front end, and supported the team where needed.",
    link: "https://github.com/AlexBearBear0319/surebo-check",
  },
];
