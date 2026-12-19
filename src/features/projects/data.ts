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
    id: "itcamp-hub",
    title: "SIM ITClub Learning Hub",
    summary:
      "A learning site for SIM ITClub's 9-month front-end bootcamp. Materials and challenges open each session, in step with the lessons.",
    category: "uxui-ai",
    tags: ["Web design", "Supabase", "Teaching"],
    year: "2026",
    image: "/images/ITCamp/project-cover.png",
    link: "https://itcamp.simitclub.com",
    caseStudy: {
      mainImage: { src: "/images/ITCamp/Homepage.png", width: 2928, height: 1518 },
      what: "A website for ITCamp: Frontendamentals, a 9-month front-end bootcamp for ITClub subcommittee members. It holds the materials and challenges for each lesson.",
      why: "I was the speaker for the first lesson. Slides alone were not enough, so I built a site to go with them. Members can go back to the material after class and practise with the challenges.",
      contributions:
        "I designed the UX/UI and built the site. Our ITClub Technical Director set up the Supabase data. After the first lesson, other EXCO members add their own materials and challenges.",
      inside: [
        {
          label: "Lesson map",
          title: "Each lesson is a planet",
          text: "The home of each lesson is a small solar system. Every topic is a moon, so members can see the whole lesson at once and pick where to start.",
          images: [
            { src: "/images/ITCamp/Lesson-page-1.png", alt: "Lesson 1 planet with HTML, CSS and JavaScript moons" },
            { src: "/images/ITCamp/Lesson-page-2.png", alt: "Lesson 2 planet with Git, Branch and Merge moons" },
          ],
        },
        {
          label: "Topic page",
          title: "Material that follows the slides",
          text: "Inside a topic, the steps match the Canva slides from class. Each idea has a short code example with its result, and a link to try it in the playground.",
          images: [
            { src: "/images/ITCamp/canva-slide-css.png", alt: "The Canva slide 'What is CSS?' from lesson 1" },
            { src: "/images/ITCamp/inside-lesson-page.png", alt: "The 'What is CSS?' topic page with a code example and its result" },
          ],
          caption: "Left: the Canva slide in class. Right: the same topic on the site.",
        },
        {
          label: "Challenges",
          title: "A challenge after each lesson",
          text: "Each lesson opens a challenge with a few missions. Members can see which missions they have cleared and their best score.",
          images: [
            { src: "/images/ITCamp/Practice-page-1.png", alt: "Challenge map with a sun and a planet for each lesson" },
            { src: "/images/ITCamp/Practice-page-2.png", alt: "Lesson 1 challenge with HTML, CSS and JavaScript missions" },
          ],
        },
        {
          label: "Leaderboard",
          title: "Who will land first?",
          text: "Scores from the challenges go to a leaderboard. The top 3 stand on the moon as astronauts with their flags, and everyone else is listed below.",
          images: [
            { src: "/images/ITCamp/leaderboard-1.png", alt: "Leaderboard top 3 as astronauts with flags on the moon" },
            { src: "/images/ITCamp/leaderboard-2.png", alt: "Leaderboard list of the other players and their scores" },
          ],
        },
      ],
      process: [
        {
          label: "Idea",
          title: "Inspired by space",
          text: "ITCamp runs for nine months, one topic at a time. I wanted members to feel like they were on a trip, not just reading notes. So each lesson is a planet on a map, and the challenges orbit the sun. The colours start at a bright sky and end in deep space.",
          compact: true,
          images: [{ src: "/images/ITCamp/space-palette.png", alt: "Space colour palette: sky blue, lavender, violet, deep purple and near black" }],
          caption: "The colour palette, from a bright sky to deep space.",
        },
        {
          label: "Wireframe",
          title: "Designed in Figma, built with Claude",
          text: "I designed every screen in Figma first: the lesson map, the challenge pages and the leaderboard. Then I gave the designs to Claude and built the site with it, one screen at a time. I checked each page against my Figma file and changed what did not feel right.",
          images: [
            { src: "/images/ITCamp/wireframe-homepage.png", alt: "Figma wireframe: Home page" },
            { src: "/images/ITCamp/wireframe-lesson-1.png", alt: "Figma wireframe: Lesson map" },
            { src: "/images/ITCamp/wireframe-lesson-2.png", alt: "Figma wireframe: Lesson map with a topic card" },
            { src: "/images/ITCamp/wireframe-lesson-3.png", alt: "Figma wireframe: Lesson map, final layout" },
            { src: "/images/ITCamp/wireframe-practice-1.png", alt: "Figma wireframe: Challenge map around the sun" },
            { src: "/images/ITCamp/wireframe-practice-2.png", alt: "Figma wireframe: Lesson challenge list" },
            { src: "/images/ITCamp/wireframe-leaderboard-top3.png", alt: "Figma wireframe: Leaderboard top 3 on the planet" },
            { src: "/images/ITCamp/wireframe-leaderboard-list.png", alt: "Figma wireframe: Leaderboard list of other players" },
          ],
        },
      ],
    },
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
