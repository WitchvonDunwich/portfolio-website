import { profile } from "@/config/profile";

// About section text. Text in [brackets] is a placeholder. Replace it with your own words.

// Big opening line. Keep it short and calm.
export const aboutLead = "I like making things feel simple, for the people who use them.";

// Your story, 2 or 3 short paragraphs.
export const aboutStory = [
  "I started designing in high school, in the publications team of the student council, making posters and social posts for school events. Later I got curious about why some apps feel easy and others don't. My first UX project was a redesign of the Yale School of Art website in my diploma, and I've been designing screens ever since.",
  "Now I study computer science at SIM UOW, which helps me design with real constraints in mind and work well with developers. Lately I've been exploring how AI can make tools easier to use.",
  "At SIM ITClub I run marketing. I plan our posts and events, and I design most of what we put out.",
];

// Skills, grouped. Design first, because that is your main focus.
export const skillGroups = [
  { title: "UX/UI Design", items: ["Prototyping", "Figma", "Illustrator"] },
  { title: "Tech & AI", items: ["HTML, CSS, JavaScript", "Java, Python, SQL", "Cybersecurity basics"] },
  { title: "Marketing", items: ["Graphic design", "Social media", "Copywriting"] },
];

// Small facts shown next to the story. Delete any you don't want.
export const quickFacts = [
  { label: "Based in", value: "Singapore" },
  { label: "Studying", value: "Computer Science, SIM UOW" },
  { label: "Speaks", value: "English, Bahasa Indonesia" },
  { label: "Off screen", value: "Watching films and reading" },
];

// Photos in the About pile. The first one shows on top. Click the pile to see the next.
// Put the files in /public/images. Leave src as null to show an empty lilac tile.
export type AboutPhoto = { src: string | null; alt: string; caption?: string }; // caption is optional

export const aboutPhotos: AboutPhoto[] = [
  { src: profile.portrait, alt: "Kimberly standing in a cafe" },
  { src: "/images/about-2.jpg", alt: "Kimberly at the Google sign at DevFest", caption: "DevFest at Google Singapore" },
  { src: "/images/about-3.jpg", alt: "Kimberly and friends looking at a laptop at an event" },
  { src: "/images/about-4.jpg", alt: "Kimberly showing her laptop to two friends" },
];
