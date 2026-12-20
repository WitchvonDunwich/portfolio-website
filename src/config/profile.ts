// Edit this file to change the text on the site.
// Text in [brackets] is a placeholder. Replace it with your real details.

export const profile = {
  name: "Kimberly",
  role: "Digital Solutions Engineer",
  focus: "AI & Automation",
  label: "Computer Science · SIM UOW · Singapore",
  headline: ["Hi, I'm Kimberly.", "I design and build things that are easy to use and nice to look at."],
  headlineHighlight: "design and build", // These words in the headline get a lilac highlight
  intro: "I study computer science and focus on UX/UI design & AI. I also run marketing for SIM ITClub, graphic design is my passion.",
  email: "by.kimberly.goh@gmail.com",
  linkedin: "https://www.linkedin.com/in/kimberly-goh-k/",
  github: "https://github.com/WitchvonDunwich",
  cvUrl: "/resume_Kimberly.pdf", // Put your resume in /public/resume_Kimberly.pdf
  heroImage: "/images/about-photo-bw.jpg", // Example: "/images/hero.jpg" (put the file in /public/images)
  portrait: "/images/profile-photo-1.jpg", // Example: "/images/portrait.jpg"
};

// Same order as the sections on the page.
export const navItems = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
