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
          text: "I designed every screen in Figma first: the lesson map, the challenge pages and the leaderboard. Then I gave the designs to Claude and built the site with it. I checked each page against my Figma file and changed what did not feel right.",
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
    id: "simplify",
    title: "SIMplify: Campus Study Spot Finder",
    summary: "A web app that helps SIM students find a free study spot in the campus library.",
    category: "uxui-ai",
    tags: [],
    year: "2026",
    image: "/images/SIMplify/project-cover.png",
    link: null, // The live site and Supabase are off now
    caseStudy: {
      mainImage: { src: "/images/SIMplify/Main-Image.png", width: 5096, height: 2224 },
      what: "A web app that helps SIM students find a free study spot in the campus. Students check in with a QR code, tell others how crowded a spot is, and earn points they can spend on rewards.",
      why: "Students walk around the library to look for a seat, and they cannot know how crowded a zone is before they go. We wanted to show this live, in one place. It was an internal SIM ITClub project, and my very first project.",
      contributions: "I was the UX/UI lead in a team of five. I designed the home page wireframe, and my teammates used it as the base for the other pages. I helped to polish the UX/UI, and I drew the graphics: the logo and the profile pictures.",
      inside: [
        {
          label: "Study spot finder",
          title: "See which spots are free",
          text: "The home page shows a floor plan of the Tay Eng Soon Library. Each study zone has a pin that shows if it is empty, busy or full. Students move and zoom the map, then tap a pin to see more.",
          images: [
            { src: "/images/SIMplify/screen-live-map.jpg", alt: "Live seat map of the library with coloured pins" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "QR check-in",
          title: "Scan to check in",
          text: "At the spot, students scan a QR code to check in. Then they fill in a short form: what they are doing, the module, how many seats they need and how long they will stay.",
          images: [
            { src: "/images/SIMplify/screen-check-in.jpg", alt: "Check-in form with seats, activity, module and duration" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "Crowd status",
          title: "Tell others how busy it is",
          text: "On each spot page, students can report how crowded the spot is now. Each update earns 10 points and shows in the live status log.",
          images: [
            { src: "/images/SIMplify/screen-spot-status.jpg", alt: "Spot page with status, seats, power outlets and ratings" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "Study buddy",
          title: "Find people to study with",
          text: "Students can start a study session with their friends, or join a group of new people with the same goal.",
          images: [
            { src: "/images/SIMplify/screen-study-buddy.jpg", alt: "Study buddy finder with study groups to join" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "Events calendar",
          title: "Plan around campus events",
          text: "A monthly calendar shows the events on campus. When students pick a date, they see the events of that day and a suggested study spot in the library, based on how busy the campus will be.",
          images: [
            { src: "/images/SIMplify/screen-events.jpg", alt: "Events calendar with a selected date" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "Leaderboard",
          title: "Earn your place at the top",
          text: "A live leaderboard ranks students by their points. The top three stand on a podium, and everyone else is in the list below.",
          images: [
            { src: "/images/SIMplify/screen-leaderboard.jpg", alt: "Leaderboard with a podium for the top three" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "Profile and badges",
          title: "Show your progress",
          text: "The profile shows a student's points, check-ins and study streak. IT Club badges show their rarity: common, rare or epic. Locked badges show how close the student is to getting them.",
          images: [
            { src: "/images/SIMplify/screen-profile.jpg", alt: "Profile with points, experience, streak and check-ins" },
            { src: "/images/SIMplify/screen-badges.jpg", alt: "IT Club badges with rarity tiers" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "Rewards store",
          title: "Spend your points",
          text: "Students spend their points in the rewards store. There are physical rewards, virtual rewards and room or equipment bookings. Each item shows its cost and how many are left.",
          images: [
            { src: "/images/SIMplify/screen-rewards.jpg", alt: "Rewards store with items and their points cost" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
        {
          label: "AI chatbot",
          title: "AI Study Chatbot",
          text: "Students can ask the chatbot about study spots in the library. It finds a spot that matches what they like, and tells them which spots are free now.",
          images: [
            { src: "/images/SIMplify/screen-study-ai.jpg", alt: "Chat with the study AI and its spot suggestions" },
          ],
          aspect: "aspect-[606/1192]",
          phone: true,
        },
      ],
      limitations: "The map only displays one part of Singapore Institute Management. Students can only check in at the Tay Eng Soon Library, hence the study spot is limited.",
      process: [
        {
          label: "Graphics",
          title: "A logo and a friendly mascot",
          text: "I drew the logo: a pin on a book, for finding a place to study. I also drew a TV-head mascot with six faces, which students see as their profile picture.",
          images: [{ src: "/images/SIMplify/graphics.png", alt: "SIMplify logo and six mascot profile pictures with different faces" }],
          compact: true,
          compactWidth: "max-w-2xl",
        },
        {
          label: "Wireframe",
          title: "A base for the team",
          text: "I started the wireframes in Figma: the home page, the check-in form and the study buddy page. The deadline was tight, so I stopped halfway. My teammates used my home page as the base and made the other pages with AI. Then I helped to polish them.",
          images: [
            { src: "/images/SIMplify/wireframe-homepage.png", alt: "Figma wireframe: Home page with campus map and spots" },
            { src: "/images/SIMplify/wireframe-check-in.png", alt: "Figma wireframe: Check-in form for a location" },
            { src: "/images/SIMplify/wireframe-study-buddy.png", alt: "Figma wireframe: Find study buddies page" },
          ],
          columns: 3,
          aspect: "aspect-[1440/2182]",
        },
      ],
    },
  },
  {
    id: "yale-art",
    title: "Yale School of Art website redesign",
    summary: "A cleaner, easier-to-use redesign of the Yale School of Art website.",
    category: "uxui-ai",
    tags: ["Figma", "UX/UI", "Web"],
    year: "2025",
    image: "/images/Yale/project-cover.png",
    link: null,
    caseStudy: {
      mainImage: { src: "/images/Yale/project-cover.png", width: 1342, height: 736 },
      what: "A redesign of the Yale School of Art website for my Interaction Design module. We redesigned the home, About Us, Programmes, Graphic Design and Contact Us pages.",
      why: "The current site is hard to use. The text is small and dense, every page looks different, and there is no clear menu, so key details like admissions are easy to miss.",
      contributions: "I was the lead designer in a team of five. I set the colours (based on Yale's brand colours), fonts and layout, and designed the home page. I guided the team so every page looks the same, and helped teammates when they were unsure about their pages.",
      insidePages: [
        {
          name: "Homepage",
          text: "The first page most visitors see. We kept one clear message at the top, then short sections that lead to the main parts of the school.",
          shots: [
            { src: "/images/Yale/home.jpg", alt: "Redesigned home page with the main menu and hero image", title: "One clear starting point", text: "A big image and a short intro, with a menu, search and language switcher that stay the same on every page." },
            { src: "/images/Yale/home-programmes.jpg", alt: "Home page section with four programme cards", title: "Study programmes", text: "The four MFA programmes as image cards, each one link away from its own page." },
            { src: "/images/Yale/home-events.jpg", alt: "Home page sections for upcoming events and student publications", title: "Events and publications", text: "Upcoming events in a colourful slider, then student publications, so the page feels alive without long text." },
          ],
        },
        {
          name: "About Us",
          text: "The old About page was one long column of text and plain links. We split it into short parts that are easy to scan.",
          shots: [
            { src: "/images/Yale/about-offer.jpg", alt: "About Us page with the Master of Fine Arts offer card", title: "What we offer", text: "Each offer has an image, a clear title and a short paragraph, instead of one dense block of text." },
            { src: "/images/Yale/about-find-out-more.jpg", alt: "About Us page with topic buttons such as Mission Statement and History", title: "Links in clear groups", text: "Each topic is now its own button, so visitors find what they need fast." },
          ],
        },
        {
          name: "Programmes",
          text: "Students come here to compare what the school offers. We made the list easy to filter and each option easy to read.",
          shots: [
            { src: "/images/Yale/programmes.jpg", alt: "Programme page with qualification filters and a search bar", title: "Find your programme", text: "Filters by qualification type and a search bar help students narrow down the options fast." },
            { src: "/images/Yale/programmes-cards.jpg", alt: "Grid of programme cards with images, types and short descriptions", title: "One card per programme", text: "Each card shows the type, the name and one line about the programme, so they are easy to compare." },
          ],
        },
        {
          name: "Programme page: Graphic Design",
          text: "An example of a programme page. Every programme uses the same layout, so students know where to look.",
          shots: [
            { src: "/images/Yale/graphic-design.jpg", alt: "Graphic Design MFA page with breadcrumbs and section links", title: "Everything about one programme", text: "Breadcrumbs show where you are. Quick links jump to the overview, study plan, credits, alumni and application." },
            { src: "/images/Yale/graphic-design-overview.jpg", alt: "Graphic Design course overview text next to an artwork", title: "Course overview", text: "Short paragraphs in a light blue box, next to a bold artwork, so the text is easy to read." },
          ],
        },
        {
          name: "Contact Us",
          text: "On the old site, contact details were spread across many pages. Now they are all in one place.",
          shots: [
            { src: "/images/Yale/contact.jpg", alt: "Contact Us page with the address, phone numbers and admissions emails", title: "All contacts in one place", text: "The address, hotlines and department emails, grouped and spaced so they are easy to scan." },
          ],
        },
      ],
      inside: [
        {
          label: "",
          divider: true,
          title: "The full prototype",
          text: "All five pages from top to bottom.",
          images: [{ src: "/images/Yale/all-pages.jpg", alt: "All five redesigned pages side by side: Home, About Us, Contact Us, Programmes and Graphic Design" }],
          aspect: "aspect-[2880/2239]",
        },
      ],
      processTitle: "How we made it",
      process: [
        {
          label: "Problems",
          title: "What was wrong with the old site",
          text: "We listed five problems: small, dense text with low contrast; a messy layout; a different background and style on each page; no clear menu; and a layout that breaks on phones.",
          images: [],
          textOnly: true,
        },
        {
          label: "Design",
          title: "From paper sketches to Figma",
          text: "We sketched low-fidelity layouts on paper to agree on the structure, then built the high-fidelity prototype in Figma. We used Yale's brand blues to keep the school's identity, with one set of fonts and a grid.",
          images: [],
          textOnly: true,
        },
        {
          label: "Testing",
          title: "What 28 testers said",
          text: "We shared the prototype in a survey. 96% rated the text easy to read (4 or 5 stars), 93% found the information easy to understand, and 86% rated the overall experience 4 or 5 stars.",
          images: [],
          textOnly: true,
        },
      ],
      limitations: "We only had time for one version of the design. Testers liked the colours and fonts, but some said it felt too safe for an art school, and asked for more playful shapes, fonts or motion.",
    },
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
