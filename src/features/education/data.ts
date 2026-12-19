// Education: diploma and degree only. Newest first.
// Text in [brackets] is a placeholder. Replace it with your real details.

export type EducationItem = {
  period: string;
  level: "Degree" | "Diploma";
  current: boolean; // true = filled blue dot on the timeline
  title: string;
  school: string;
  details?: string; // optional, e.g. GPA
};

export const education: EducationItem[] = [
  {
    period: "Oct 2025 — Now",
    level: "Degree",
    current: true,
    title: "Bachelor of Computer Science (AI, Big Data and Cyber Security)",
    school: "University of Wollongong · SIM Global Education · Singapore"
  },

  {
    period: "Oct 2024 — Sep 2025",
    level: "Diploma",
    current: false,
    title: "Diploma in Information Technology",
    school: "SIM Global Education · Singapore",
    details: "GPA 3.875.",
  },
];
