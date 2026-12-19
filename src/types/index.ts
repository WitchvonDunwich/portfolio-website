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
  /** Text for the link on the project page. Default: the web address */
  linkLabel?: string;
  /** Optional project page at /projects/<id>. When set, the card opens this page. */
  caseStudy?: CaseStudy;
};

export type InsidePage = {
  name: string;
  text: string;
  /** Screens of this page. Shown two per row. */
  shots: { src: string; alt: string; title: string; text: string }[];
  /** Shape of the screens. Default: "aspect-[1440/900]" */
  aspect?: string;
};

export type CaseStudy = {
  /** Big image at the top of the project page. It can differ from the card cover (`image`). */
  mainImage?: { src: string; width: number; height: number };
  what: string;
  why: string;
  contributions: string;
  /** "Take a look inside": the main screens, one block each. */
  inside: CaseStudyBlock[];
  /** "Take a look inside" grouped by page: a heading and paragraph per page, then its screens. Shown before `inside`. */
  insidePages?: InsidePage[];
  /** "How I made it": ideas and process. Optional. */
  process?: CaseStudyBlock[];
  /** Title of the process section. Default: "How I made it" */
  processTitle?: string;
  /** Short note on what the project does not cover */
  limitations?: string;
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
  /** Width of the small image, as a Tailwind class. Default: "max-w-md" */
  compactWidth?: string;
  /** Image shape as a Tailwind class. Default: "aspect-[1.93]" */
  aspect?: string;
  /** Show the images in a row that scrolls sideways (for phone screens) */
  scroll?: boolean;
  /** Phone screens: show the text on the left and the phones on the right */
  phone?: boolean;
  caption?: string;
  /** Two per row: text on top, one screen below as wide as the column */
  pair?: boolean;
  /** Line above the block */
  divider?: boolean;
  /** Text only, no image and no empty image box */
  textOnly?: boolean;
};
