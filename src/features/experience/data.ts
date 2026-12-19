// Experience and achievements. Text in [brackets] is a placeholder. Replace it with your real details.
// Newest first. Each point: what you did, and what changed because of it.

export type ExperienceKind = "Tech" | "Design" | "Marketing";

export type ExperienceItem = {
  period: string;
  kind: ExperienceKind;
  role: string;
  org: string;
  points: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "[2025] — Now",
    kind: "Marketing",
    role: "Marketing Director",
    org: "ITClub · SIM",
    points: [
      "Lead a team of [X] people. We plan posts, events and campaigns.",
      "[Made a new club brand: logo, colours and post templates.]",
      "[Grew Instagram from X to Y followers in Z months.]",
    ],
    tags: ["Branding", "Social", "Team lead"],
  },
  {
    period: "[20XX]",
    kind: "Design",
    role: "[UX/UI Designer]",
    org: "[Company / Project] · Singapore",
    points: ["[Designed N screens in Figma for product.]", "[Ran N user tests and fixed the top problems.]"],
    tags: ["Figma", "User testing", "Prototyping"],
  },
  {
    period: "[20XX]",
    kind: "Tech",
    role: "[AI project or internship]",
    org: "[Internship / Personal project]",
    points: ["[Built a tool with Next.js and an AI API. It does task for users.]", "[Cut task time from X to Y.]"],
    tags: ["Next.js", "TypeScript", "AI API"],
  },
];

export type Achievement = {
  meta: string; // e.g. "Finalist · 2025"
  title: string;
  text: string;
  link?: string;
};

export const achievements: Achievement[] = [
  { meta: "[Finalist · 20XX]", title: "[Hackathon name]", text: "[Built project in 48 hours with a team of N.]" },
  { meta: "[Google / Coursera · 20XX]", title: "[Certificate name]", text: "[UX design or AI course. Add the link.]" },
  { meta: "ITClub · [20XX]", title: "[Campaign / award]", text: "[Result, e.g. biggest event turnout]" },
];
