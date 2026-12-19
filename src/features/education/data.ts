// Education: diploma and degree only. Newest first.
// Text in [brackets] is a placeholder. Replace it with your real details.

export type EducationItem = {
  period: string;
  level: "Degree" | "Diploma";
  current: boolean; // true = "Studying now" badge and a filled dot
  title: string;
  school: string;
  details: string;
};

export const education: EducationItem[] = [
  {
    period: "[20XX] — Now",
    level: "Degree",
    current: true,
    title: "BSc Computer Science",
    school: "SIM · University of Wollongong · Singapore",
    details: "Focus: UX/UI, AI, web development. [Final project: title, one line]",
  },
  {
    period: "[20XX — 20XX]",
    level: "Diploma",
    current: false,
    title: "[Diploma in Course]",
    school: "[School] · [City]",
    details: "[Focus: Focus, Focus. GPA / award: if good, add it]",
  },
];
