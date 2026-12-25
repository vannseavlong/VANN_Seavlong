/**
 * Per-project roadmap and search-engine text, keyed by slug.
 * A project with `futureWork` also shows the "open for collaborators" invite.
 */
export interface ProjectExtras {
  /** Used in <title>; the site name is appended. Aim for under 45 characters. */
  seoTitle: string;
  /** Meta and social description. Aim for under 160 characters. */
  seoDescription: string;
  futureWork?: string[];
}

export const projectExtras: Record<string, ProjectExtras> = {
  "longcelot-sheet-db": {
    seoTitle: "longcelot-sheet-db: Google Sheets Database",
    seoDescription:
      "Schema-first TypeScript adapter that uses Google Sheets as a database for Node.js MVPs and staging. Published on npm.",
    futureWork: [
      "Sequelize and Drizzle adapters",
      "Join queries across multiple actor sheets",
      "Invite-only registration policy",
      "Clearer permission errors and matrix validation",
    ],
  },
  gitask: {
    seoTitle: "GITASK: Git-Backed Kanban for Markdown",
    seoDescription:
      "A Kanban board where Markdown files are tasks and git is the history. VS Code extension, npm CLI and local browser UI.",
    futureWork: [
      "Sprint burndown, velocity and reports",
      "CLI commands to list tasks and show stats",
      "Overdue and stale task reminders",
      "Standalone CLI binaries for macOS, Windows and Linux",
    ],
  },
  mongkolka: {
    seoTitle: "Mongkolka: Khmer Wedding Website Platform",
    seoDescription:
      "Khmer and English wedding platform for Cambodian couples: wedding websites, guest lists, RSVP, budget and checklist.",
    futureWork: [
      "More Khmer invitation templates",
      "Full guest headcount in RSVP",
      "Automated backups with a tested restore",
      "A first-run guide for new couples",
    ],
  },
  "project-control-center": {
    seoTitle: "Project Control Center: Side Project Monitor",
    seoDescription:
      "One dashboard for side projects: backend uptime, frontend deploy status and Claude Code agents, stored in Google Sheets.",
    futureWork: [
      "Alerts after repeated health-check failures",
      "Run history and approval states for agents",
      "Money tracked per project",
      "A backup and restore guide",
    ],
  },
  img2webp: {
    seoTitle: "img2webp: Free Image to WebP Converter",
    seoDescription:
      "Convert images to WebP online with quality and resize options and ZIP download. Files are not stored on the server.",
    futureWork: [
      "AVIF output",
      "Conversion in the browser, so files are never uploaded",
      "Saved quality and resize presets",
    ],
  },
  "ib-math-guide": {
    seoTitle: "IB Math Guide: AA and AI Lessons",
    seoDescription:
      "Free IB Mathematics lessons, interactive practice, printable worksheets and mock papers, with an AA vs AI guide.",
    futureWork: [
      "More AI SL practice papers",
      "Simulation labs for normal distribution, regression and compound interest",
      "A shared lesson layout across all units",
    ],
  },
  "paw-pet-service-booking-app": {
    seoTitle: "Paw: Flutter Pet Service Booking App",
    seoDescription:
      "Pet service booking app built with Flutter, an Express 5 API on Google Sheets and a React admin portal.",
    futureWork: [
      "Online payments for bookings",
      "Booking notifications",
      "Automated app tests",
    ],
  },
  "tia4-calculator": {
    seoTitle: "Tia4: Embeddable Online Graphing Calculator",
    seoDescription:
      "A web graphing calculator with tables, statistics and matrices that any site can embed with one script tag.",
    futureWork: [
      "More calculator functions and regression tools",
      "Lesson integrations built on the embed API",
      "Khmer language user guide",
    ],
  },
  "khmer-typing-practice": {
    seoTitle: "Khmer Typing Practice Online",
    seoDescription:
      "Learn Khmer Unicode typing with a visual keyboard, finger guidance, coeng cluster help and live WPM and accuracy.",
    futureWork: [
      "More word banks and levels",
      "Progress history over time",
      "A better practice experience on phones",
    ],
  },
  tosleng: {
    seoTitle: "TosLeng: Play Khmer Board Games Online",
    seoDescription:
      "Play Khla Si Ko, Rek, chess and more with a friend in the browser. Send a link and start a two-player game.",
    futureWork: [
      "Check the Khmer games against local house rules",
      "Review the Khmer game names with native speakers",
      "Add more Khmer board games",
      "Run a private relay for online play",
    ],
  },
  "birthday-wish": {
    seoTitle: "Birthday Wish: Animated Greeting Link",
    seoDescription:
      "A personalized birthday page in one link: make a wish, blow out candles, take a selfie and save a keepsake card.",
    futureWork: [
      "More greeting themes",
      "Khmer language option",
      "Custom messages and photos in the shared link",
    ],
  },
};
