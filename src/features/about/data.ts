import { profile } from "@/config/profile";

// About section text. Text in [brackets] is a placeholder. Replace it with your own words.

// Big opening line. Keep it short and calm.
export const aboutLead = "I like making things feel simple, for the people who use them.";

// Your story, 2 or 3 short paragraphs.
export const aboutStory = [
  "[How you got into design. For example: I started with posters and slides for school events, then got curious about why some apps feel easy and others don't.]",
  "I study computer science at SIM UOW, so I can design a screen and also understand how it gets built. Lately I've been exploring how AI can make tools easier to use.",
  "At SIM ITClub I run marketing. I plan our posts and events, and I design most of what we put out.",
];

// Skills, grouped. Design first, because that is your main focus.
export const skillGroups = [
  { title: "Design", items: ["UX/UI design", "Figma", "Prototyping", "[User research]"] },
  { title: "Tech & AI", items: ["Next.js, TypeScript", "Tailwind CSS", "[AI tools you use]"] },
  { title: "Marketing", items: ["Graphic design", "Social media", "Event campaigns"] },
];

// Small facts shown next to the story. Delete any you don't want.
export const quickFacts = [
  { label: "Based in", value: "Singapore" },
  { label: "Studying", value: "Computer Science, SIM UOW" },
  { label: "Open to", value: "[Internship / full-time, from Month Year]" },
];

// Photos in the About pile. The first one shows on top. Click the pile to see the next.
// Put the files in /public/images. Leave src as null to show an empty lilac tile.
export type AboutPhoto = { src: string | null; alt: string; caption?: string }; // caption is optional

export const aboutPhotos: AboutPhoto[] = [
  { src: profile.portrait, alt: "Kimberly standing in a cafe" },
  { src: "/images/about-2.jpg", alt: "Kimberly at the Google sign at DevFest", caption: "[DevFest at Google Singapore]" },
  { src: "/images/about-3.jpg", alt: "Kimberly and friends looking at a laptop at an event" },
  { src: "/images/about-4.jpg", alt: "Kimberly showing her laptop to two friends" },
];
