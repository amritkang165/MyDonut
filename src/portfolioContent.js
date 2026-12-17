export const projects = [
  {
    id: "meraward",
    name: "MERAWARD",
    image: "meraward.png",
    imageAlt: "MERAWARD demo showing voice, photo and written civic reporting",
    previewLabel: "LOCAL DEMO",
    kind: "CIVIC TECH · TEAM PROJECT",
    color: "mint",
    line: "A little more power to the people.",
    description:
      "Find your ward, prepare a complaint, and follow its story. A civic-reporting demo built around the people using it.",
    stack: ["React", "Python", "AWS"],
    role: "Team lead · frontend · ward data",
    problem:
      "Finding where to report a local issue can be harder than reporting it.",
    contribution:
      "I led the team, built the frontend, worked on ward data, and handled the submission for First Commit · Bharat Builds Tour.",
    detail:
      "Voice, photo, and text intake lead to a reviewed complaint and English/Hindi drafts. The current demo uses historical ward boundaries and a demo outbox; it does not send complaints to officials.",
  },
  {
    id: "Pocki",
    name: "Pocki",
    image: "pocki.png",
    imageAlt: "Pocki iOS app showing a monthly budget and spending summary",
    previewLabel: "NATIVE iOS",
    kind: "NATIVE iOS · PERSONAL PROJECT",
    color: "peach",
    line: "Your money, a little less complicated.",
    description:
      "An on-device finance companion, built for everyday UPI payments and a clearer picture of your spending.",
    stack: ["Swift", "SwiftUI", "SwiftData"],
    role: "iOS app development",
    problem:
      "Keeping up with everyday payments shouldn’t mean another spreadsheet to maintain.",
    contribution:
      "I built a native iOS finance tracker with a screenshot-to-expense parser for UPI payments, local storage, and a SwiftUI interface.",
    detail:
      "Offline-first and designed to keep financial data on the phone. The repository includes the app source and setup instructions; this is not an App Store download.",
  },
  {
    id: "ReGit",
    name: "ReGit",
    image: "regit.png",
    imageWidth: 2240,
    imageHeight: 1520,
    imageAlt:
      "ReGit local demo showing a split semantic diff between two research document versions",
    previewLabel: "LOCAL RESEARCH DEMO",
    kind: "RESEARCH TOOLS · TEAM PROJECT",
    color: "lilac",
    line: "Every good idea has a history.",
    description:
      "Version control for research: documents, PDFs, chats, and code, with semantic changes and live collaboration.",
    stack: ["Python", "FastAPI", "React"],
    role: "Co-built with Muneer Alam",
    problem:
      "Research is more than lines of code. Its history needs to understand the artifacts being changed.",
    contribution:
      "I co-built ReGit with Muneer Alam for Gradient Rush, where our team placed in the Top 6.",
    detail:
      "The project combines content-addressed history, semantic diffs, three-way prose merging, CRDT collaboration, and version-aware search. Explore the repository for the architecture and local demo.",
  },
  {
    id: "khata-ledger",
    name: "Khata Ledger",
    image: "khata-ledger.png",
    imageAlt:
      "Khata Ledger voice-entry screen in an isolated demo shop account",
    previewLabel: "LOCAL DEMO SHOP",
    kind: "VOICE AI · PERSONAL PROJECT",
    description:
      "A voice-first credit ledger for small shops. Speak a note, keep track of balances, and review uncertain entries before they become records.",
    stack: ["Python", "FastAPI", "Gemma 3", "SQLite"],
    role: "Full-stack development · voice & AI pipeline",
    contribution:
      "I built the voice-to-ledger flow, private shop accounts, customer matching, review queue, and passbook. Duplicate protection prevents a retried request from recording the same transaction twice.",
    detail:
      "ElevenLabs transcribes speech; Gemma 3 through local Ollama extracts ledger fields. Financial records stay in SQLite, with low-confidence notes held for correction. The screenshot uses an isolated demo account, not real customer records.",
  },
  {
    id: "clippit",
    name: "Clippit",
    image: "clippit.png",
    imageWidth: 1920,
    imageHeight: 1528,
    imageAlt:
      "Clippit macOS app view with searchable clipboard history, pinned clips, and a text preview using sample data",
    previewLabel: "NATIVE macOS",
    previewType: "APP VIEW · SAMPLE DATA",
    kind: "MAC UTILITIES · PERSONAL PROJECT",
    description:
      "A calmer place for everything you copy. A native macOS clipboard manager for finding, pinning, and reusing text, links, and images.",
    stack: ["SwiftUI", "AppKit", "Apple Vision", "SQLite"],
    role: "Native macOS app development",
    contribution:
      "I built Clippit with searchable clipboard history, pinned clips, image previews, and on-device text recognition. A global shortcut and menu-bar access keep saved clips close at hand.",
    detail:
      "History stays on the Mac, with capture controls, text transformations, and JSON export. The preview renders the app’s SwiftUI views with sample data. The source is public on GitHub. This is a development preview; a signed download is not yet available.",
  },
];

export const photos = [
  {
    src: "sunbeam-community.jpeg",
    caption: "Sunbeam · Bengaluru, Scaler",
    alt: "Sunbeam participants gathered together at Scaler in Bengaluru",
  },
  {
    src: "sunbeam-amrit.jpeg",
    caption: "Sunbeam · behind the mic",
    alt: "Amrit holding a microphone at Sunbeam",
  },
  {
    src: "sunbeam-team.jpeg",
    caption: "Sunbeam · the people behind the day",
    alt: "Amrit with the Sunbeam team at Scaler",
  },
  {
    src: "tinyfish-quad.jpeg",
    caption: "TinyFish · Quad AI, Bengaluru",
    alt: "Amrit and the event team in front of Quad AI banners",
  },
  {
    src: "tinyfish-scaler.jpeg",
    caption: "TinyFish · Scaler, Bengaluru",
    alt: "Amrit with the TinyFish and Ignite Room event team at Scaler",
  },
  {
    src: "tinyfish-amrit.jpeg",
    caption: "TinyFish · Event Lead, Ignite Room",
    alt: "Amrit wearing a TinyFish and Ignite Room event T-shirt at Scaler",
  },
  {
    src: "sunbeam-announcement.webp",
    caption: "Sunbeam · organizer announcement",
    alt: "Hack Club’s illustrated Sunbeam social organizer announcement",
  },
  {
    src: "ignite-team-card.webp",
    caption: "Ignite Room · Bengaluru core team",
    alt: "Ignite Room team card introducing Amrit Kang in events and operations for Bengaluru",
  },
];
