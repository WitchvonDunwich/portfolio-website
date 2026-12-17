import type { Project, ProjectCategory } from "@/types";

// Tabs, in the order they show. The first tab is open when the page loads.
export const categories: { id: ProjectCategory; label: string }[] = [
  { id: "uxui-ai", label: "UX/UI & AI" },
  { id: "graphic", label: "Graphic design" },
];

// Placeholder projects. Replace the [bracket] text with your real work.
// Images: put them in /public/images/projects/ and set `image`, e.g. "/images/projects/app.jpg".
export const projects: Project[] = [
  // UX/UI & AI
  {
    id: "uxui-1",
    title: "[App or website redesign]",
    summary: "[What you designed and the problem it solved, in one line.]",
    category: "uxui-ai",
    tags: ["[Figma]", "[User research]", "[Prototype]"],
    year: "[2026]",
    image: null,
    link: null,
  },
  {
    id: "uxui-2",
    title: "[AI feature or tool]",
    summary: "[What it does and who it helps, in one line.]",
    category: "uxui-ai",
    tags: ["[AI]", "[UX/UI]", "[Next.js]"],
    year: "[2026]",
    image: null,
    link: null,
  },
  {
    id: "uxui-3",
    title: "This portfolio",
    summary: "Designed in Figma and built with Next.js, with an AI chat that answers from my own notes.",
    category: "uxui-ai",
    tags: ["Figma", "Next.js", "AI"],
    year: "2026",
    image: null,
    link: null,
  },

  // Graphic design (ITClub and other work)
  {
    id: "graphic-1",
    title: "[ITClub event poster]",
    summary: "[Event name and what the poster was for.]",
    category: "graphic",
    tags: ["ITClub", "Poster"],
    year: "[2026]",
    image: null,
    link: null,
  },
  {
    id: "graphic-2",
    title: "[ITClub social media set]",
    summary: "[Campaign name, number of posts.]",
    category: "graphic",
    tags: ["ITClub", "Social media"],
    year: "[2026]",
    image: null,
    link: null,
  },
  {
    id: "graphic-3",
    title: "[Brand or logo work]",
    summary: "[What you made and for whom.]",
    category: "graphic",
    tags: ["Branding"],
    year: "[2025]",
    image: null,
    link: null,
  },
  {
    id: "graphic-4",
    title: "[Merch or print design]",
    summary: "[What you made and for whom.]",
    category: "graphic",
    tags: ["Print"],
    year: "[2025]",
    image: null,
    link: null,
  },
];
