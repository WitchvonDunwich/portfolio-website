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
  /** Optional project page at /projects/<id>. When set, the card opens this page. */
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  /** Big image at the top of the project page. It can differ from the card cover (`image`). */
  mainImage?: { src: string; width: number; height: number };
  what: string;
  why: string;
  contributions: string;
  /** "Take a look inside": the main screens, one block each. */
  inside: CaseStudyBlock[];
  /** "How I made it": ideas and process. Optional. */
  process?: CaseStudyBlock[];
};

export type CaseStudyBlock = {
  /** Small text on the left, e.g. the screen name. */
  label: string;
  title: string;
  text: string;
  /** 1 image shows full width. 2 or more show side by side. Leave empty for a placeholder. */
  images: { src: string; alt: string }[];
  /** Columns for the images on large screens: 2 (default) or 3. */
  columns?: 2 | 3;
  /** Show the image small, under the text, instead of full width */
  compact?: boolean;
  caption?: string;
};
