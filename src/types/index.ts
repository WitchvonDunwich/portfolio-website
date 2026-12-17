export type ProjectCategory = "uxui-ai" | "graphic";

export type Project = {
  id: string;
  title: string;
  /** One plain line: what it is or what it does. */
  summary: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  /** Path in /public, e.g. "/images/projects/faq-bot.jpg". Leave null to show an empty tile. */
  image: string | null;
  /** Case study, Figma, live site or Behance link. Optional. */
  link: string | null;
};
