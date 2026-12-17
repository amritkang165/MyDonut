export const identity = {
  name: "Amrit Kang",
  username: "amritkang165",
  location: "Bengaluru, India",
  email: "amritkang2805@icloud.com",
  github: "https://github.com/amritkang165",
  linkedin: "https://www.linkedin.com/in/amritkang28/",
  dev: "#work",
};
export const layout = {
  hero: {
    firstLine: "the",
    secondLine: "working mind of a",
    emphasis: "developer & organizer.",
    note: "a few loose ideas. follow one and see where it goes.",
  },
  ending: {
    firstLine: "Computer Science at BITS Pilani.",
    secondLine: "Building apps and organizing hackathons in Bengaluru.",
    prompt: "got a problem",
    emphasis: "figuring out?",
  },
  navigation: [
    ["about", "/about/", true],
    ["now", "/now/", true],
    ["work", "/work/", true],
    ["open source", "/opensource/", true],
    ["experience", "/experience/"],
    ["project directory", "/projects/"],
    ["résumé", "/resume/"],
    ["milestones", "/achievements/"],
    ["contact", "/contact/"],
  ].map(([label, href, primary]) => ({ label, href, primary })),
  images: {
    books: "/images/story/amrit-kathak.webp",
    astronaut: "/images/story/amrit-chess.webp",
    cutout: "/images/story/amrit-closing.webp",
  },
  cutoutAnchor: {
    desktopX: 66,
    desktopY: 33,
    handXPercent: 41,
    handYPercent: 62,
  },
};
export const chapters = {
  tinkering: {
    opening: "it started with an everyday problem.",
    heading: "so I built something.",
    detail: "Web apps, Swift, and a few experiments in Python.",
    laptop: "My MacBook. TinyFish and Ignite Room made it onto the lid.",
    astronaut: "I played chess in school.",
    books: "Two years of Kathak.",
    keys: "Clippit keeps my clipboard close at hand.",
    brain: "Behind the mic at Sunbeam.",
  },
  process: {
    heading: "learning by doing.",
    aside: "one project at a time.",
    steps: ["notice.", "try it.", "build it.", "try again."],
    center: "keep going.",
  },
  interests: [
    {
      alt: "A chess knight",
      title: "one more move.",
      body: "I played chess in school.",
      label: "My school chess days.",
    },
    {
      alt: "A pair of ghungroo",
      title: "two years of Kathak.",
      body: "Away from the keyboard, I learned Kathak for two years.",
      label: "Ghungroo for dance practice.",
    },
    {
      alt: "A handheld microphone",
      title: "behind the mic.",
      body: "I organized the Bengaluru edition of Sunbeam at Scaler.",
      label: "Sunbeam, Bengaluru.",
    },
  ],
  timeline: [
    [
      "BITS Pilani",
      "studying computer science.",
      "B.Sc. Computer Science, 2025–2029.",
    ],
    [
      "Bharat Builds Tour",
      "led the MeraWard team.",
      "I built the frontend and worked on ward data.",
    ],
    [
      "Gradient Rush",
      "co-built ReGit.",
      "Muneer and I built version control for research. Our team placed in the Top 6.",
    ],
    [
      "Sunbeam",
      "organized the Bengaluru edition.",
      "An all-girls hackathon at Scaler, part of a global event across 40 cities.",
    ],
    [
      "TinyFish",
      "led events for Ignite Room.",
      "Three back-to-back hackathons in Bengaluru.",
    ],
    [
      "open source",
      "50 merged pull requests.",
      "Across my own and other repositories · December 16, 2026.",
    ],
  ].map(([year, title, line]) => ({ year, title, line })),
};

export const winterRoles = [
  {
    title: "Contributor · Elite Coders Winter of Code (ECWoC ’27)",
    line: "I joined ECWoC ’27 in December 2026 as an open-source contributor.",
    image: "/images/story/rabbit-hole/code.webp",
    caption: "Code illustration for my ECWoC ’27 contributor role",
  },
  {
    title: "Campus Representative · Winter of Code",
    line: "I joined as a campus representative in Bengaluru in December 2026, with a focus on event planning and student recruiting.",
    image: "/images/amrit-profile.jpg",
    caption: "Amrit Kang, campus representative for Winter of Code",
  },
];

export const achievements = [
  {
    title: "Top 7 · ProdX Hackathon",
    line: "I built the frontend for iffy.ai, where people explore what-if questions through interactive, branching scenarios.",
    image: "/images/achievements/iffy-pitch.webp",
    caption: "Artwork from our iffy.ai pitch deck",
    url: "https://github.com/amritkang165/iffy-ai",
  },
  {
    title: "Top 6 · Gradient Rush",
    line: "Muneer Alam and I built ReGit so researchers could compare document revisions and edit together.",
    image: "/images/projects/regit.png",
    caption: "ReGit’s document comparison view",
    url: "/projects/regit/",
  },
  {
    title: "Core member · Open Source Club",
    line: "Core member at Scaler School of Technology since November 2026.",
    image: "/images/achievements/scaler-open-source-club.svg",
    caption: "CherryPick · Scaler Open Source Club",
  },
  ...winterRoles,
  {
    title: "Contributor · Winter of Code Social",
    line: "I joined Code Social’s winter open-source program as a contributor.",
    image: "/images/achievements/winter-of-code-social.webp",
    caption: "My Winter of Code Social contributor badge",
  },
  {
    title: "First Commit · Bharat Builds Tour",
    line: "I led the MeraWard team and worked on the frontend and Delhi ward data at the WeMakeDevs and AWS hackathon.",
    image: "/images/achievements/first-commit.webp",
    caption: "My certificate of participation · September 2026",
    url: "/projects/meraward/",
  },
  {
    title: "Bengaluru organizer · Sunbeam",
    line: "I organized the Bengaluru edition of Hack Club’s all-girls hackathon at Scaler.",
    image: "/images/events/sunbeam-community.jpeg",
    caption: "The Sunbeam community at Scaler",
    url: "/experience/",
  },
];
