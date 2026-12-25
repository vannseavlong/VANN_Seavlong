export type ProjectMediaType = "app" | "web" | "open-source";

export interface ProjectItem {
  slug: string;
  title: string;
  company?: string;
  duration: string;
  description: string;
  technologies: string[];
  achievements: string[];
  githubLink?: string;
  /** Use instead of githubLink when a project has more than one repo (e.g. app + backend) */
  repositories?: { label: string; url: string }[];
  liveLink?: string;
  /** "app" -> detail page shows a screenshot gallery, "web" -> detail page links out to liveLink, "open-source" -> links out to docs/npm */
  mediaType: ProjectMediaType;
  /** Screenshot paths under /public, only used when mediaType === "app" */
  screenshots?: string[];
  /** Path/URL to a downloadable .apk, only used when mediaType === "app" */
  apkLink?: string;
  /** Hosted documentation site, mainly used when mediaType === "open-source" */
  docsLink?: string;
  /** npm registry page, mainly used when mediaType === "open-source" */
  npmLink?: string;
  /** OG image for docsLink, used as the project card cover when coverImage isn't set */
  docsPreviewImage?: string;
  /** Preview image for the project card cover (any project). Falls back to docsPreviewImage, then app screenshots, then a generated gradient. */
  coverImage?: string;
  /** Set to false to skip generating a /projects/[slug] page and hide "View Details". Defaults to true. */
  hasDetailPage?: boolean;

  // --- Detail page showcase (all optional) ---
  /** One-line hook shown under the title in the detail page hero */
  tagline?: string;
  /** Your role on the project, shown as a hero stat */
  role?: string;
  /** Highlight numbers shown as chips in the hero. Only use numbers that are verifiable. */
  stats?: ProjectStat[];
  /** "What it does" cards */
  features?: ProjectFeature[];
  /** Desktop screenshots shown in browser frames (/public paths). */
  gallery?: ProjectShot[];
  /** Mobile screenshots shown in phone frames, for web projects. Apps use `screenshots`. */
  mobileGallery?: ProjectShot[];
  /** Illustrative mockup (SVG/PNG) used when there are no real screenshots. */
  illustration?: string;
  /** Code/terminal snippet rendered in an editor window */
  snippet?: ProjectSnippet;
  /** Accent color of the detail page hero. Defaults to "blue". */
  theme?: ProjectTheme;
}

export type ProjectTheme =
  "blue" | "violet" | "emerald" | "amber" | "rose" | "teal" | "slate";

export type FeatureIcon =
  | "bolt"
  | "lock"
  | "database"
  | "mobile"
  | "globe"
  | "chart"
  | "users"
  | "palette"
  | "code"
  | "terminal"
  | "cloud"
  | "star"
  | "keyboard"
  | "book"
  | "gift"
  | "layers";

export interface ProjectStat {
  value: string;
  label: string;
}

export interface ProjectFeature {
  title: string;
  text: string;
  icon?: FeatureIcon;
}

export interface ProjectShot {
  src: string;
  caption?: string;
}

export interface ProjectSnippet {
  filename: string;
  language: string;
  code: string;
}

export const ownProjects: ProjectItem[] = [
  {
    slug: "longcelot-sheet-db",
    gallery: [
      {
        src: "/project/longcelot-sheet-db/desktop-1.webp",
        caption: "Documentation home",
      },
      { src: "/project/longcelot-sheet-db/desktop-2.webp", caption: "Guides" },
      {
        src: "/project/longcelot-sheet-db/desktop-3.webp",
        caption: "API reference",
      },
    ],
    mobileGallery: [
      {
        src: "/project/longcelot-sheet-db/mobile-1.webp",
        caption: "Docs on mobile",
      },
    ],
    tagline:
      "A schema-first TypeScript database adapter that uses Google Sheets as the storage engine, published on npm.",
    theme: "emerald",
    stats: [
      {
        value: "17",
        label: "CLI commands",
      },
      {
        value: "411",
        label: "test cases across 33 test files",
      },
      {
        value: "0.1.48",
        label: "current npm version",
      },
      {
        value: "3",
        label: "optional SQL adapters",
      },
    ],
    features: [
      {
        title: "Schema-first DSL",
        text: "Define tables in TypeScript with defineTable and column builders; they become sheet tabs automatically.",
        icon: "code",
      },
      {
        title: "Actor-based isolation",
        text: "Each user role owns its own Google Sheet, while an admin registry sheet stays central, with a cross-actor permission matrix.",
        icon: "users",
      },
      {
        title: "Auth built in",
        text: "createAuthRouter wires Google Sign-In and JWT in one call, with role-based registration policy.",
        icon: "lock",
      },
      {
        title: "Safe migrations",
        text: "Hash-based schema versioning detects stale user sheets, and sync --all-users pushes changes with rate-limit backoff.",
        icon: "database",
      },
    ],
    snippet: {
      language: "typescript",
      filename: "schemas/user/bookings.ts",
      code: "export default defineTable({\n  name: 'bookings',\n  actor: 'user',\n  timestamps: true,\n  columns: {\n    booking_id: string().required().unique(),\n    service: string().required(),\n    status: string().enum(['pending','confirmed','cancelled']).default('pending'),\n    price: number().min(0),\n  },\n});",
    },
    title: "longcelot-sheet-db",
    duration: "2026",
    description:
      "A schema-first, actor-aware database adapter for Node.js that uses Google Sheets as the storage engine, built for MVPs, prototypes, and staging environments where running a real database is not worth the cost.",
    technologies: [
      "TypeScript",
      "Node.js",
      "Google Sheets API",
      "Google OAuth",
      "Express",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "Commander",
      "Inquirer",
    ],
    achievements: [
      "Designed a schema-first TypeScript DSL that compiles table definitions into live Google Sheets, with full CRUD (create, createMany, findMany, findOne, count, update, upsert, delete)",
      "Built actor-based data isolation so each user role owns its own sheet, with cross-actor access blocked and permissions enforced automatically",
      "Shipped a CLI (init, generate, sync, validate, seed, migrate, drop and rename schema elements, mock-users) with CI-friendly non-interactive flags",
      "Added hash-based schema version tracking that detects stale user sheets at runtime, with warn, error, and auto-sync recovery modes",
      "Built a shared adapter contract so Postgres, MySQL, and Prisma can be swapped in for the Sheets backend without rewriting any CRUD calls",
      "Published the package to npm with automated CI, versioned releases, and a hosted documentation site",
    ],
    githubLink: "https://github.com/vannseavlong/longcelot-sheet-staging",
    mediaType: "open-source",
    docsLink: "https://longcelot-sheet-db.web.app/",
    npmLink: "https://www.npmjs.com/package/longcelot-sheet-db",
    docsPreviewImage: "/project/longcelot-sheet-db/og-image.png",
  },
  {
    slug: "gitask",
    gallery: [
      { src: "/project/gitask/desktop-1.webp", caption: "Kanban board" },
      { src: "/project/gitask/desktop-2.webp", caption: "Overview" },
      { src: "/project/gitask/desktop-3.webp", caption: "Sprint" },
      { src: "/project/gitask/desktop-4.webp", caption: "Home, across projects" },
    ],
    tagline:
      "A Kanban board for a plain-Markdown Tasks folder: the folder is the status, and git is the history.",
    theme: "blue",
    stats: [
      { value: "3", label: "ways to use it: VS Code, CLI and browser" },
      { value: "690+", label: "test cases across 80 test files" },
      { value: "0.8.0", label: "current version" },
    ],
    features: [
      {
        title: "Git-backed moves",
        text: "Dragging a card runs git mv, updates the task date and commits only that file. It never pushes.",
        icon: "bolt",
      },
      {
        title: "Plain Markdown tasks",
        text: "One file per task, with no database or accounts, so people and coding agents share one board.",
        icon: "book",
      },
      {
        title: "Planning views",
        text: "Board, list, timeline, overview and sprint views, with assignees, sub-tasks and custom fields.",
        icon: "chart",
      },
      {
        title: "Reports and GitHub sync",
        text: "Export done work by person as HTML, Markdown or CSV, and optionally sync one way to GitHub Issues.",
        icon: "cloud",
      },
    ],
    snippet: {
      language: "bash",
      filename: "terminal",
      code: "npx gitask-cli serve             # board in your browser\ngitask new Web-login-page        # create from the template\ngitask move <task> <column>      # git mv + date bump + commit\ngitask report --format md        # what was done, by person",
    },
    title: "GITASK",
    duration: "2026",
    description:
      "A git-backed Kanban for a Tasks folder, shipped as a VS Code extension and an npm CLI with a local browser UI. Moving a card moves the Markdown file and commits the change.",
    technologies: [
      "TypeScript",
      "Node.js",
      "React 19",
      "Tailwind CSS v4",
      "shadcn/ui",
      "VS Code Extension API",
      "esbuild",
      "Vite",
      "Docusaurus",
      "pnpm",
    ],
    achievements: [
      "Split the project into a pure TypeScript core, a CLI, a VS Code extension and one React UI shared by the extension webview and the browser",
      "Made card moves safe for a working repo by committing only the task's own paths, leaving other staged or dirty files untouched",
      "Built a local browser UI that listens on 127.0.0.1, requires a random token on every request and rejects requests from other web pages",
      "Tested the core against real temporary git repositories",
      "Automated releases so a version tag publishes the CLI to npm and the extension to the VS Code Marketplace and Open VSX",
      "Wrote a documentation website with Docusaurus",
    ],
    githubLink: "https://github.com/vannseavlong/GITASK",
    mediaType: "open-source",
    docsLink: "https://gitask-me.web.app/",
    npmLink: "https://www.npmjs.com/package/gitask-cli",
    docsPreviewImage: "/project/gitask/og-image.png",
  },
  {
    slug: "mongkolka",
    tagline:
      "A Khmer and English wedding platform: couple websites, guest lists, RSVP and planning tools, with portals for couples, vendors and admins.",
    theme: "rose",
    stats: [
      { value: "5", label: "apps: public site, three portals and an API" },
      { value: "880+", label: "test cases across 100+ test files" },
      { value: "2", label: "languages: Khmer and English" },
    ],
    features: [
      {
        title: "Wedding websites",
        text: "Couples pick a template, set sections, colours and fonts, and publish a site with a Khmer and English switch.",
        icon: "globe",
      },
      {
        title: "Guests and RSVP",
        text: "Guest lists with personal invitation links, RSVP, and guest wishes and photos that the couple approves.",
        icon: "users",
      },
      {
        title: "Planning tools",
        text: "Budget, checklist and milestones for the couple.",
        icon: "chart",
      },
      {
        title: "Couple-owned photo storage",
        text: "Photos are stored in the couple's own Google Drive.",
        icon: "cloud",
      },
    ],
    title: "Mongkolka",
    duration: "2026",
    description:
      "A wedding planning platform, first aimed at Cambodian couples. Couples plan the wedding, manage guests and publish a wedding website or e-invitation, with separate portals for couples, vendors and admins on one API.",
    technologies: [
      "Next.js 16",
      "React",
      "TypeScript",
      "Express",
      "Google Sheets DB",
      "Google OAuth",
      "Google Drive API",
      "Turborepo",
      "pnpm",
      "Firebase Hosting",
      "Render",
    ],
    achievements: [
      "Structured as a Turborepo and pnpm monorepo with four Next.js apps, an Express API and shared UI and template packages",
      "Built a shared template renderer for couple wedding sites with Khmer and English content",
      "Built Google and email sign-in, with several members able to manage one couple's wedding",
      "Used longcelot-sheet-db (my own npm package) with Google Sheets as the database",
    ],
    githubLink: "https://github.com/vannseavlong/Mongkolka",
    liveLink: "https://mongkolka.web.app/",
    mediaType: "web",
  },
  {
    slug: "project-control-center",
    gallery: [
      {
        src: "/images/projects/pcc/opengraph-image.png",
        caption: "Mission Control dashboard",
      },
      {
        src: "/project/project-control-center/desktop-1.webp",
        caption: "Secure sign-in (email or Google)",
      },
    ],
    mobileGallery: [
      {
        src: "/project/project-control-center/mobile-1.webp",
        caption: "Mobile sign-in",
      },
    ],
    tagline:
      "One dark-themed dashboard for backend uptime, frontend deploys and Claude Code agents across all my side projects.",
    theme: "slate",
    stats: [
      {
        value: "23",
        label: "API route handlers",
      },
      {
        value: "5",
        label: "Google Sheets tables",
      },
      {
        value: "4",
        label: "apps",
      },
      {
        value: "10 min",
        label: "health-check cron interval",
      },
    ],
    features: [
      {
        title: "Backend uptime",
        text: "Pings Render services on a schedule, auto-detects /health endpoints, wakes sleeping free-tier services and keeps response-time history.",
        icon: "chart",
      },
      {
        title: "Deploy status",
        text: "Pulls live Vercel deploy state per project, with auto-scraped Open Graph thumbnails and no screenshot service.",
        icon: "cloud",
      },
      {
        title: "Home-screen widgets",
        text: "Installable PWA plus SwiftUI/WidgetKit and Kotlin/Jetpack Glance widgets using a revocable, SHA-256-hashed token.",
        icon: "mobile",
      },
      {
        title: "Zero database cost",
        text: "Data lives in a Google Sheet through longcelot-sheet-db; auth is a single allowlisted email via password or Google OAuth.",
        icon: "database",
      },
    ],
    snippet: {
      language: "bash",
      filename: "terminal",
      code: "pnpm install     # installs the whole workspace\npnpm dev         # starts apps/web\npnpm build       # builds every package/app\npnpm type-check  # type-checks every package/app\npnpm --filter @pcc/db db:sync   # sync sheet schemas",
    },
    title: "Project Control Center",
    duration: "2026",
    description:
      "A single Mission Control dashboard for side projects: live backend uptime, frontend deploy status, and a roster of Claude Code agents, all backed by a Google Sheet instead of a hosted database.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "TanStack Query",
      "dnd-kit",
      "Google Sheets DB",
      "Google OAuth",
      "GitHub Actions",
      "Turborepo",
      "pnpm",
    ],
    achievements: [
      "Built a live uptime monitor that pings every Render service, auto-detects /health endpoints, wakes sleeping free-tier instances on demand, and keeps a response-time history",
      "Integrated the Vercel API for live deploy status per project, paired with auto-scraped Open Graph thumbnails so cards show what each site actually looks like without a screenshot service",
      "Shipped a full CRUD portal for projects, agents, and settings, gated behind email/password or Google OAuth for a single allowlisted account",
      "Used longcelot-sheet-db (a self-published npm package) as a schema-first typed data layer, so a Google Sheet behaves like a real database from the app's perspective",
      "Wired a self-triggering GitHub Actions cron to hit the health-check endpoint every 10 minutes, keeping free-tier backends warm without a paid cron tier",
      "Structured as a pnpm + Turborepo monorepo with shared UI, types, and config packages across the Next.js portal and a local agent-bridge daemon",
    ],
    liveLink: "https://pcclongcelot.vercel.app/",
    mediaType: "web",
    coverImage: "/images/projects/pcc/opengraph-image.png",
  },
  {
    slug: "img2webp",
    gallery: [
      { src: "/project/img2webp/desktop-1.webp", caption: "Drop images" },
      { src: "/project/img2webp/desktop-2.webp", caption: "Set quality" },
    ],
    mobileGallery: [
      { src: "/project/img2webp/mobile-1.webp", caption: "Mobile" },
    ],
    tagline:
      "A privacy-first image to WebP converter: drop images, pick the quality, download. Nothing is stored.",
    theme: "slate",
    features: [
      {
        title: "Batch conversion",
        text: "Drag in several images and download the converted files together.",
        icon: "layers",
      },
      {
        title: "Quality and resize",
        text: "Choose the output quality, and resize or rename each file before converting.",
        icon: "palette",
      },
      {
        title: "Nothing stored",
        text: "The API converts images in memory and returns them without saving them.",
        icon: "lock",
      },
    ],
    title: "img2webp",
    duration: "2026",
    description:
      "A small web tool that converts images to WebP. A static Next.js frontend sends each file to a FastAPI service, which converts it with Pillow and returns it without storing it.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Python",
      "FastAPI",
      "Pillow",
      "Firebase Hosting",
      "Render",
    ],
    achievements: [
      "Built a drag-and-drop queue with previews and a status for each file",
      "Kept transparency when converting images that have it",
      "Split hosting between a static frontend on Firebase and a Python API on Render",
    ],
    githubLink: "https://github.com/vannseavlong/Img2web-longcelot",
    liveLink: "https://img2webp-longcelot.web.app/",
    mediaType: "web",
    coverImage: "/project/img2webp/cover.webp",
  },
  {
    slug: "ib-math-guide",
    gallery: [
      { src: "/project/ib-math-guide/desktop-1.webp", caption: "Home" },
      { src: "/project/ib-math-guide/desktop-2.webp", caption: "Topics" },
      { src: "/project/ib-math-guide/desktop-3.webp", caption: "Resources" },
    ],
    mobileGallery: [
      { src: "/project/ib-math-guide/mobile-1.webp", caption: "Mobile home" },
      { src: "/project/ib-math-guide/mobile-2.webp", caption: "Mobile topics" },
    ],
    title: "IB Math Guide",
    duration: "2026",
    description:
      "A free teaching platform for IB Mathematics, built for my own Grade 11 students. It starts with an honest AA vs AI decision guide, then leads into per-unit lessons, interactive practice with unlockable model answers, printable worksheets and exam-style mock papers.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "KaTeX",
      "next/og",
    ],
    achievements: [
      "Wrote a decision guide that compares Analysis & Approaches and Applications & Interpretation side by side, including SL vs HL, career paths and an FAQ",
      "Designed lesson pages with a consistent structure: key idea, formula boxes, worked examples, then practice with collapsible solutions",
      "Built interactive practice where students enter answers, finish the set, receive a key, and unlock a side-by-side comparison with model answers",
      "Added mock paper review pages (Paper 1, 2, 3) and printable worksheets with question and answer export modes",
      "Rendered all maths server-side with KaTeX, with print-ready styles, keyboard-accessible navigation and a generated Open Graph image",
      "Drove the curriculum pages from a single data file and stored answer keys in source so they stay stable for teachers, making new units quick to add",
    ],
    githubLink:
      "https://github.com/vannseavlong/vann-seavlong-teaching-material",
    liveLink: "https://vann-seavlong-teaching-material.vercel.app/",
    mediaType: "web",
    coverImage: "/images/projects/ib-math-guide/opengraph-image.png",
  },
  {
    slug: "paw-pet-service-booking-app",
    tagline:
      "A pet-service booking platform: Flutter mobile app, Express API on Google Sheets, and a React admin portal.",
    theme: "violet",
    stats: [
      {
        value: "51",
        label: "REST endpoints",
      },
      {
        value: "12",
        label: "app screens",
      },
      {
        value: "10",
        label: "Sheets tables",
      },
      {
        value: "3",
        label: "codebases",
      },
    ],
    features: [
      {
        title: "Clean-architecture Flutter app",
        text: "Four-layer structure (core, data, domain, presentation) with GetX for state, DI and navigation, plus dev and prod flavors.",
        icon: "mobile",
      },
      {
        title: "Booking flow",
        text: "Browse shops, search, view pet details, add a booking and get a confirmation screen, across 12 screens.",
        icon: "bolt",
      },
      {
        title: "Role-based API",
        text: "Express 5 API with user, merchant and admin roles, Google OAuth, merchant invites and applications, and rate limiting.",
        icon: "lock",
      },
      {
        title: "Admin portal",
        text: "React/Vite dashboard for orders, shops, users, content catalogue and merchant applications, built on ShadcnUI and TanStack Router.",
        icon: "layers",
      },
    ],
    snippet: {
      language: "bash",
      filename: "backend_paw (terminal)",
      code: "pnpm dev                 # API with hot reload\npnpm db:sync             # push schemas/ to Google Sheets\npnpm db:seed seeds/admin.ts --skip-existing\npnpm test                # vitest suite, in-memory fake adapter",
    },
    title: "Paw: Pet Service Booking App",
    duration: "June 1 - 12, 2026",
    description:
      "A mobile app for booking pet care and carrying services such as boarding and walking, backed by a custom lightweight backend.",
    technologies: [
      "Flutter",
      "Dart",
      "GetX",
      "Dio",
      "Node.js",
      "TypeScript",
      "Express 5",
      "Google Sheets DB",
      "Google OAuth",
      "Render",
    ],
    achievements: [
      "Built with Clean Architecture across four layers (presentation, domain, data, and a shared core) with a strict inward dependency flow",
      "Implemented an offline first repository pattern with Dio that falls back to a local in memory cache when the API is unreachable",
      "Added Google OAuth login via deep links, with tokens stored securely using flutter_secure_storage",
      "Designed a custom design system with color tokens, typography (Fraunces and DM Sans/Mono), and a spacing scale",
      "Built a custom backend that uses Google Sheets as the datastore through a self made, schema validated ORM style library (longcelot-sheet-db)",
      "Implemented REST APIs for auth, profiles, bookings, and services using Express 5 and JWT sessions, deployed on Render with separate dev and prod build flavors",
    ],
    repositories: [
      {
        label: "Mobile App",
        url: "https://github.com/vannseavlong/pet_carring",
      },
      { label: "Backend", url: "https://github.com/vannseavlong/backend_paw" },
    ],
    mediaType: "app",
    screenshots: [
      "/project/paw/Home.jpg",
      "/project/paw/Login-Signup.jpg",
      "/project/paw/Booking.jpg",
      "/project/paw/StayList.jpg",
      "/project/paw/Profile.jpg",
      "/project/paw/Logout.jpg",
    ],
    apkLink: "/downloads/paw.apk",
  },
  {
    slug: "tia4-calculator",
    gallery: [
      { src: "/project/tia4-calculator/desktop-1.webp", caption: "Calculator" },
      { src: "/project/tia4-calculator/desktop-2.webp", caption: "User guide" },
      { src: "/project/tia4-calculator/desktop-3.webp", caption: "Embed docs" },
    ],
    mobileGallery: [
      { src: "/project/tia4-calculator/mobile-1.webp", caption: "Mobile" },
    ],
    tagline:
      "A graphing calculator for the web that any site can embed as a floating bubble with one script tag.",
    theme: "teal",
    stats: [
      { value: "~4 KB", label: "gzipped embed loader" },
      { value: "7", label: "regression models" },
      { value: "1", label: "script tag to embed" },
    ],
    features: [
      {
        title: "Graphing and tables",
        text: "Define functions, set the window, then graph, zoom, trace and browse a value table.",
        icon: "chart",
      },
      {
        title: "Deep maths support",
        text: "Lists, matrices, statistics, probability distributions, finance functions and polynomial roots.",
        icon: "book",
      },
      {
        title: "Embeddable widget",
        text: "A Shadow DOM bubble opens the calculator in a sandboxed iframe, with an API to prefill and read results.",
        icon: "code",
      },
      {
        title: "Works offline",
        text: "Installable as a PWA, with history and variables saved between visits.",
        icon: "mobile",
      },
    ],
    snippet: {
      language: "html",
      filename: "your-lesson-page.html",
      code: '<script\n  src="https://bubble-calculator.web.app/v1/embed.js"\n  data-tia4-auto\n  data-position="bottom-right"\n  defer\n></script>',
    },
    title: "Tia4 Calculator",
    duration: "2026",
    description:
      "A graphing-calculator-style scientific calculator for the web. It works as a standalone site, and tutorials or course pages can embed it with one script tag.",
    technologies: [
      "TypeScript",
      "React 19",
      "Zustand",
      "Tailwind CSS v4",
      "Vite",
      "Vitest",
      "Playwright",
      "Firebase Hosting",
    ],
    achievements: [
      "Wrote a framework-free expression engine (lexer, Pratt parser, AST and evaluator) that never uses eval",
      "Modelled the keypad as data and the calculator behaviour as a pure reducer, keeping React views thin",
      "Built an embed protocol over postMessage where both sides check the sender's origin",
      "Added a program editor and interpreter with conditionals, loops and jumps",
      "Wrote a searchable user guide with tests that check every example gives its documented result",
    ],
    liveLink: "https://bubble-calculator.web.app/",
    mediaType: "web",
    coverImage: "/project/tia4-calculator/cover.webp",
  },
  {
    slug: "khmer-typing-practice",
    gallery: [
      {
        src: "/project/khmer-typing-practice/desktop-1.webp",
        caption: "Pick a mode and level",
      },
      {
        src: "/project/khmer-typing-practice/desktop-2.webp",
        caption: "Live practice with finger guide",
      },
    ],
    mobileGallery: [
      { src: "/project/khmer-typing-practice/mobile-1.webp", caption: "Home" },
      {
        src: "/project/khmer-typing-practice/mobile-2.webp",
        caption: "Practice",
      },
    ],
    tagline:
      "A Khmer Unicode typing trainer with a live visual keyboard, finger guidance and coeng-cluster support.",
    theme: "amber",
    stats: [
      {
        value: "5",
        label: "practice levels",
      },
      {
        value: "2",
        label: "keyboard layouts",
      },
      {
        value: "3",
        label: "practice modes",
      },
      {
        value: "5",
        label: "word banks, from consonants to speed mix",
      },
    ],
    features: [
      {
        title: "Coeng-aware typing",
        text: "Treats the subscript sign plus consonant as one atomic typeable unit, with Khmer character decomposition.",
        icon: "keyboard",
      },
      {
        title: "Visual keyboard and finger guide",
        text: "Color-coded keys per finger, live key highlights and an animated SVG hand diagram.",
        icon: "palette",
      },
      {
        title: "Live stats",
        text: "Real-time WPM, accuracy, streak, timer and error count, with a missed-characters heatmap in results.",
        icon: "chart",
      },
      {
        title: "Personal bests",
        text: "Stored in localStorage, with confetti on a new record and Web Audio feedback.",
        icon: "star",
      },
    ],
    title: "Khmer Typing Practice",
    duration: "2026",
    description:
      "A Khmer Unicode typing tutor built from scratch around Khmer's own input model, not a Latin typing-test template with a word list swapped in: real-time per-character feedback, a finger-guided visual keyboard, and a step-by-step breakdown of how each syllable is actually typed.",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Zustand",
      "next/og",
      "Web Audio API",
      "canvas-confetti",
      "Turbopack",
    ],
    achievements: [
      "Built a syllable-aware diffing input that reads raw IME keystrokes from a hidden input, buffering a standalone coeng marker until its subscript consonant arrives so coeng clusters are never split mid-cluster",
      "Wrote a keystroke decomposition engine that breaks any Khmer word into an ordered list of physical keystrokes with finger assignment, powering both a live 'how to type this' panel and an interactive rule-by-rule tutorial",
      "Maintained two independent keyboard maps (Windows NiDA and macOS Apple Khmer) in both code-to-character and character-to-code directions, switchable live mid-session without losing state",
      "Built a finger-guided visual keyboard with an animated SVG hand diagram that highlights the next finger to move, derived live from the current target character",
      "Shipped a fully client-only, static-export-friendly architecture (Zustand + localStorage, no backend) with a server-rendered next/og OG image generated per request",
      "Structured practice into 5 levels (consonants/vowels, words, sentences, coeng clusters, speed-mix review) with WPM/accuracy/streak tracking and persisted personal bests",
    ],
    githubLink: "https://github.com/vannseavlong/khmer-typing",
    liveLink: "https://khmer-typing-lime.vercel.app",
    mediaType: "web",
    coverImage: "/images/projects/khmer-typing/opengraph-image.png",
  },
  {
    slug: "tosleng",
    tagline:
      "Two-player board games in the browser, including the Khmer games Khla Si Ko and Rek. Send a link and play.",
    theme: "amber",
    stats: [
      { value: "7", label: "board games" },
      { value: "2", label: "Khmer games: Khla Si Ko and Rek" },
    ],
    features: [
      {
        title: "Invite by link",
        text: "Choose a game, send the link to a friend and play, with automatic reconnection.",
        icon: "users",
      },
      {
        title: "Works on mobile data",
        text: "Moves travel through two MQTT relays over secure WebSocket, so no direct link between phones is needed.",
        icon: "mobile",
      },
      {
        title: "One engine for every game",
        text: "Each game is a small module; the lobby, board, turns and online play work with it automatically.",
        icon: "layers",
      },
    ],
    title: "TosLeng",
    duration: "2026",
    description:
      "A browser board game site for two players: Khla Si Ko, Rek, Chess, 12 Men's Morris, Tic-Tac-Toe, Four in a Row and Reversi, played online through a shared link.",
    technologies: ["React 19", "JavaScript", "Vite", "MQTT", "WebSocket", "chess.js", "Vercel"],
    achievements: [
      "Designed a common game interface (init, moves, apply, result) that all seven games plug into",
      "Built online play that uses two public relays at once, so the game continues if one is down",
      "Wrote tests for the game rules",
      "Prerendered the landing page and added SEO metadata",
    ],
    liveLink: "https://tos-leng.vercel.app/",
    mediaType: "web",
    coverImage: "/project/tosleng/og-image.png",
  },
  {
    slug: "birthday-wish",
    gallery: [
      {
        src: "/project/birthday-wish/desktop-1.webp",
        caption: "Write your wish",
      },
      {
        src: "/project/birthday-wish/desktop-2.webp",
        caption: "Blow out the candles",
      },
    ],
    mobileGallery: [
      { src: "/project/birthday-wish/mobile-1.webp", caption: "Wish input" },
      {
        src: "/project/birthday-wish/mobile-2.webp",
        caption: "Cake animation",
      },
    ],
    tagline:
      "An interactive 3D Valentine's photo gallery with a gift-unboxing animation and floating photo cards.",
    theme: "rose",
    stats: [
      {
        value: "11",
        label: "3D gallery layouts",
      },
      {
        value: "17",
        label: "React components",
      },
      {
        value: "86",
        label: "photo assets in the gallery folder",
      },
    ],
    features: [
      {
        title: "Gift unboxing",
        text: "A 3D gift box opens with an animation to start the experience.",
        icon: "gift",
      },
      {
        title: "Many gallery layouts",
        text: "Sphere, spiral, tunnel, cone, heart, kaleidoscope, carousel, film strip, masonry and more.",
        icon: "layers",
      },
      {
        title: "Love message editor",
        text: "Write and preview a heartfelt message in-page.",
        icon: "star",
      },
      {
        title: "Romantic atmosphere",
        text: "Floating hearts, stars and ambient effects, built with Three.js, React Three Fiber and Framer Motion.",
        icon: "palette",
      },
    ],
    title: "Birthday Wish",
    duration: "2026",
    description:
      "A personalized, animated birthday experience delivered as a single shareable link, no backend: a wish, candles to blow out, a selfie with a birthday hat, and a keepsake card to download.",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Framer Motion",
      "Radix UI",
      "shadcn/ui",
      "Web Audio API",
      "Canvas 2D",
      "html2canvas",
      "jsPDF",
    ],
    achievements: [
      "Built a URL-personalized landing flow (name and birth date read from query params) with no routing or backend required",
      "Animated a candle-blowing sequence with confetti and balloons, synced to a 'Happy Birthday' melody synthesized in-browser via the Web Audio API",
      "Implemented selfie capture with getUserMedia, compositing a birthday-hat overlay onto the photo via Canvas 2D, with graceful degradation when the camera is denied or unavailable",
      "Rendered a pixel-accurate keepsake card through an isolated iframe and exported it client-side as PNG or PDF with html2canvas + jsPDF",
      "Tuned the full flow to be responsive across mobile, tablet, and desktop, with a replay path that resets state without reloading the page",
    ],
    githubLink: "https://github.com/vannseavlong/BD-Wish",
    liveLink: "https://bd-wish-two.vercel.app/",
    mediaType: "web",
    coverImage: "/project/birthday-wish/og-image.png",
  },
];

export const schoolProjects: ProjectItem[] = [
  {
    slug: "air-quality-monitoring-system",
    illustration: "/project/air-quality-monitoring-system/cover.svg",
    theme: "emerald",
    title: "Air Quality Monitoring System",
    duration: "June 2025 - August 2025",
    description:
      "Learn to create an air quality monitoring system using Flutter, FastAPI, connected to Open-meteo live sensor data.",
    technologies: [
      "Flutter",
      "FastAPI",
      "open-meteo",
      "XGBOOST model selection",
    ],
    githubLink: "https://github.com/LONGCELOT/Air_Quality_Prediction/",
    achievements: [
      "Integrate everything together",
      "Prediction accuracy improvement",
      "Members: Bin Sodina, Nhek ChanPanha, Chea LivChea, Hong Pimolsaknan, VANN Seavlong (Me)",
    ],
    mediaType: "app",
    screenshots: [],
  },
  {
    slug: "quiz-app",
    illustration: "/project/quiz-app/cover.svg",
    theme: "violet",
    title: "Quiz App",
    duration: "June 2025 - August 2025",
    description:
      "Learn to create a quiz app using Flutter and provided API integration",
    technologies: ["Flutter", "API integration"],
    githubLink: "https://github.com/LONGCELOT/quizApp/",
    achievements: [
      "Integrate everything together",
      "Prediction accuracy improvement",
      "Members: VANN Seavlong",
    ],
    mediaType: "app",
    screenshots: [],
  },
  {
    slug: "movie-booking-ticket-system",
    illustration: "/project/movie-booking-ticket-system/cover.svg",
    theme: "rose",
    title: "Movie Booking Ticket System",
    duration: "January 2025 - May 2025",
    description:
      "Learn to create a movie booking ticket system using React vite, express, connected to a share database server on Heidy SQL.",
    technologies: ["React.js", "Express.js", "MySQL", "Heidy SQL"],
    achievements: [
      "Learn MySQL queries",
      "OOP Concepts unlock",
      "Members: Bin Sodina, Nhek ChanPanha, VANN Seavlong (Me)",
    ],
    mediaType: "web",
  },
  {
    slug: "academic-record-system",
    illustration: "/project/academic-record-system/cover.svg",
    theme: "teal",
    title: "Academic Record System Database + Figma UI",
    duration: "July 2024 - August 2024",
    description:
      "Learn to design a database schema with relationship, ER-Diagram and create a user-friendly UX/UI interface for managing academic records.",
    technologies: ["MySQL", "Figma", "Mamp server Php my admin"],
    achievements: [
      "Learn MySQL queries",
      "OOP Concepts unlock",
      "Members: Bin Sodina, Nhek ChanPanha, Chea LivChea, Hong PimolSaknan, VANN Seavlong (Me)",
    ],
    mediaType: "app",
    screenshots: [],
  },
  {
    slug: "rice-quality-detection-system",
    illustration: "/project/rice-quality-detection-system/cover.svg",
    theme: "amber",
    title: "Rice Quality Detection System",
    duration: "July 2024 - August 2024",
    description:
      "Created own dataset and trained a model to detect the quality of rice. This project allowed me to understand the basics of machine learning and image classification. Yet this project is not fully completed due to time limitations.",
    technologies: ["Python", "Roboflow", "TensorFlow"],
    githubLink: "https://github.com/LONGCELOT/Rice-Qualification-Detection.git",
    achievements: [
      "Python",
      "Roboflow",
      "Members: Bin Sodina, Nhek ChanPanha, Hong PimolSaknan, Mona Ameliazzaman, VANN Seavlong (Me)",
    ],
    mediaType: "app",
    screenshots: [],
  },
  {
    slug: "baw-project-khmer-enterprise",
    gallery: [
      {
        src: "/project/baw-project-khmer-enterprise/desktop-1.webp",
        caption: "Khmer landing page",
      },
      {
        src: "/project/baw-project-khmer-enterprise/desktop-3.webp",
        caption: "English home",
      },
      {
        src: "/project/baw-project-khmer-enterprise/desktop-4.webp",
        caption: "About the project",
      },
    ],
    mobileGallery: [
      {
        src: "/project/baw-project-khmer-enterprise/mobile-1.webp",
        caption: "Mobile landing",
      },
      {
        src: "/project/baw-project-khmer-enterprise/mobile-2.webp",
        caption: "Mobile home (English)",
      },
    ],
    tagline:
      "A bilingual Khmer and English digital education website, rebuilt on one responsive design system.",
    theme: "teal",
    stats: [
      {
        value: "17",
        label: "rebuilt HTML pages",
      },
      {
        value: "2",
        label: "languages",
      },
      {
        value: "9 to 1",
        label: "duplicated stylesheets merged into one design system",
      },
    ],
    features: [
      {
        title: "One design system",
        text: "A single system.css holds tokens, components, breakpoints, dark mode, print styles and reduced-motion support.",
        icon: "layers",
      },
      {
        title: "Shared behavior layer",
        text: "site.js builds the header and footer and powers the mobile drawer, theme switch, scroll reveal and quizzes.",
        icon: "code",
      },
      {
        title: "Lightweight video",
        text: "Videos load as thumbnails and the YouTube iframe is created only on click, with search and filters.",
        icon: "globe",
      },
      {
        title: "Accessible by design",
        text: "Skip links, semantic landmarks, aria state, visible focus rings and 44px+ touch targets.",
        icon: "lock",
      },
    ],
    title: "BAW Project at Khmer Enterprise (KE)",
    duration: "June 2023 - July 2023",
    description:
      "Developed a sample website for the BAW project at Khmer Enterprise, related to Digital Education platform which allow student to access the video solution to each exercise from text book base with QR code.",
    technologies: ["html", "css", "javascript"],
    githubLink: "https://github.com/LONGCELOT/My-Final-BAW.git",
    liveLink: "https://longcelot.github.io/My-Final-BAW/",
    achievements: [
      "Won a first round award in top 8",
      "Team Collaboration with 5 members",
      "Certified by Khmer Enterprise",
    ],
    mediaType: "web",
  },
  {
    slug: "flappy-bird-game-clone",
    illustration: "/project/flappy-bird-game-clone/cover.svg",
    theme: "emerald",
    title: "Flappy Bird Game Clone",
    duration: "April 2023 - June 2023",
    description:
      "Learn how to build a Flappy Bird game clone using Python and Pygame. This project allow me to understand some basic game development using Pygame.",
    technologies: ["Python", "Pygame"],
    githubLink: "https://github.com/LONGCELOT/FlappyBird.git",
    achievements: [
      "Implemented a good graphics and sound effects from open-source resources",
      "The game display the score live and has a game over screen",
      "Members: VANN Seavlong (Me), Chea LivChea",
    ],
    mediaType: "app",
    screenshots: [],
  },
];

export const internshipExperiences: ProjectItem[] = [
  {
    slug: "beasy-cleaning-pest-landing-page",
    title: "bEasy: Cleaning & Pest Landing Page",
    company: "Suntel technology Cambodia",
    duration: "Present",
    description:
      "A landing page for bEasy, a cleaning and pest control service company in Cambodia. The website is built using React.js, JavaScript, and CSS, then refactor to Next.js with shadcn for SEO friendly and it is designed to be responsive and user-friendly.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Firebase",
      "Next.js",
      "shadcn",
      "GA4",
    ],
    liveLink: "https://beasy.info/en",
    achievements: [
      "Implemented responsive design for mobile and desktop + fully translated in Khmer, English and Chinese",
      "Integrated Firebase for user performanc and event tracking",
      "Work as a Frontend Intern contributing to some part of the website while learning from senior developers",
      "Get some real working experience in a software company environment",
      "Contributed with some other projects as assigned",
    ],
    mediaType: "web",
    hasDetailPage: false,
  },
  {
    slug: "isi-marketing-internship",
    title: "ISI Intern in Marketing Department",
    company:
      "ISI Group: Innovation, Striving, Integrity, and Growing together (ISIG)",
    duration: "January 2024",
    description:
      "Assisted in the categories the POSM materials, and develop a digital catalog for ISI products",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://catalogue.isisteel.com.kh/",
    achievements: ["New Experience as first time internship experience"],
    mediaType: "web",
    hasDetailPage: false,
  },
];

export const allProjects: ProjectItem[] = [
  ...ownProjects,
  ...schoolProjects,
  ...internshipExperiences,
];

export const hasDetailPage = (project: ProjectItem): boolean =>
  project.hasDetailPage !== false;

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  allProjects.find(
    (project) => project.slug === slug && hasDetailPage(project),
  );
