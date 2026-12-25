import { useCallback, useEffect, useState } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { IconType } from "react-icons";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaMobileAlt,
  FaDownload,
  FaChevronLeft,
  FaChevronRight,
  FaBook,
  FaNpm,
  FaGlobe,
  FaCode,
  FaBolt,
  FaLock,
  FaDatabase,
  FaChartLine,
  FaUsers,
  FaPalette,
  FaTerminal,
  FaCloud,
  FaStar,
  FaKeyboard,
  FaGift,
  FaLayerGroup,
  FaTimes,
} from "react-icons/fa";
import {
  allProjects,
  hasDetailPage,
  FeatureIcon,
  ProjectItem,
  ProjectMediaType,
  ProjectShot,
  ProjectTheme,
} from "../../data/projects";
import { projectExtras } from "../../data/projectExtras";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {
  BrowserFrame,
  IllustrationFrame,
  PhoneFrame,
  TerminalFrame,
} from "../../components/project/DeviceFrames";

interface NavLink {
  slug: string;
  title: string;
}

interface ProjectPageProps {
  project: ProjectItem;
  prev: NavLink | null;
  next: NavLink | null;
}

// Full class names so Tailwind can see them.
const THEMES: Record<ProjectTheme, { hero: string; glow: string; soft: string; text: string; ring: string }> = {
  blue: { hero: "from-slate-900 via-blue-900 to-blue-600", glow: "bg-blue-400/30", soft: "bg-blue-50", text: "text-blue-600", ring: "ring-blue-200" },
  violet: { hero: "from-slate-900 via-violet-900 to-violet-600", glow: "bg-violet-400/30", soft: "bg-violet-50", text: "text-violet-600", ring: "ring-violet-200" },
  emerald: { hero: "from-slate-900 via-emerald-900 to-emerald-600", glow: "bg-emerald-400/30", soft: "bg-emerald-50", text: "text-emerald-600", ring: "ring-emerald-200" },
  amber: { hero: "from-slate-900 via-amber-900 to-amber-600", glow: "bg-amber-400/30", soft: "bg-amber-50", text: "text-amber-600", ring: "ring-amber-200" },
  rose: { hero: "from-slate-900 via-rose-900 to-rose-600", glow: "bg-rose-400/30", soft: "bg-rose-50", text: "text-rose-600", ring: "ring-rose-200" },
  teal: { hero: "from-slate-900 via-teal-900 to-teal-600", glow: "bg-teal-400/30", soft: "bg-teal-50", text: "text-teal-600", ring: "ring-teal-200" },
  slate: { hero: "from-gray-950 via-slate-900 to-slate-700", glow: "bg-slate-400/20", soft: "bg-slate-50", text: "text-slate-600", ring: "ring-slate-200" },
};

const TYPE_META: Record<ProjectMediaType, { label: string; Icon: IconType }> = {
  app: { label: "Mobile App", Icon: FaMobileAlt },
  web: { label: "Web Project", Icon: FaGlobe },
  "open-source": { label: "Open Source", Icon: FaCode },
};

const FEATURE_ICONS: Record<FeatureIcon, IconType> = {
  bolt: FaBolt,
  lock: FaLock,
  database: FaDatabase,
  mobile: FaMobileAlt,
  globe: FaGlobe,
  chart: FaChartLine,
  users: FaUsers,
  palette: FaPalette,
  code: FaCode,
  terminal: FaTerminal,
  cloud: FaCloud,
  star: FaStar,
  keyboard: FaKeyboard,
  book: FaBook,
  gift: FaGift,
  layers: FaLayerGroup,
};

const captionFromSrc = (src: string) =>
  (src.split("/").pop() ?? "")
    .replace(/\.[a-z]+$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\d+\b/g, "")
    .trim() || "Screen";

const hostOf = (url?: string) => {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
};

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const SITE_URL = "https://vann-seavlong.vercel.app";

/** Trims a description to a length search results can show, on a word boundary. */
const shorten = (text: string, max = 158) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max - 1))}…`;

/* ------------------------------------------------------------------ */
/* Hero visual                                                         */
/* ------------------------------------------------------------------ */

const HeroVisual = ({ project }: { project: ProjectItem }) => {
  const phones = (project.mediaType === "app" ? project.screenshots : project.mobileGallery?.map((s) => s.src)) ?? [];
  const desktop =
    project.gallery?.[0]?.src ?? project.coverImage ?? project.docsPreviewImage;
  const url = hostOf(project.liveLink ?? project.docsLink);

  // 1) Mobile app -> fanned phones
  if (project.mediaType === "app" && phones.length > 0) {
    const [front, left, right] = phones;
    return (
      <div className="relative mx-auto flex h-[420px] w-full max-w-md items-center justify-center sm:h-[480px]">
        {left && (
          <PhoneFrame
hasStatusBar={project.mediaType === "app"}
            src={left}
            alt={`${project.title} screen`}
            className="absolute left-0 top-10 w-[34%] -rotate-6 opacity-90"
          />
        )}
        {right && (
          <PhoneFrame
hasStatusBar={project.mediaType === "app"}
            src={right}
            alt={`${project.title} screen`}
            className="absolute right-0 top-10 w-[34%] rotate-6 opacity-90"
          />
        )}
        <PhoneFrame
hasStatusBar={project.mediaType === "app"}
          src={front}
          alt={`${project.title} home screen`}
          priority
          className="relative z-10 w-[44%] animate-float"
        />
      </div>
    );
  }

  // 2) Web / open-source with a real screenshot -> browser (+ phone / terminal)
  if (desktop) {
    return (
      <div className={`relative mx-auto w-full max-w-xl ${phones[0] ? "pb-16" : "pb-10"}`}>
        <BrowserFrame
          src={desktop}
          alt={`${project.title} preview`}
          url={url}
          priority
          className="animate-float"
        />
        {phones[0] && (
          <PhoneFrame
hasStatusBar={project.mediaType === "app"}
            src={phones[0]}
            alt={`${project.title} on mobile`}
            className="absolute bottom-0 right-2 z-10 w-[24%] sm:-right-3"
          />
        )}
        {project.snippet && !phones[0] && (
          <TerminalFrame
            {...project.snippet}
            className="absolute -bottom-2 -left-3 z-10 hidden w-[62%] text-[11px] sm:block sm:-left-8"
          />
        )}
      </div>
    );
  }

  // 3) Illustrated mockup
  if (project.illustration) {
    return (
      <div className="mx-auto w-full max-w-xl">
        <IllustrationFrame
          src={project.illustration}
          alt={`${project.title} design mockup`}
          priority
          className="animate-float"
        />
      </div>
    );
  }

  // 4) Nothing visual yet
  const { Icon } = TYPE_META[project.mediaType];
  return (
    <div className="mx-auto flex aspect-[8/5] w-full max-w-xl items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur">
      <Icon className="h-20 w-20 text-white/70" />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

const Lightbox = ({
  shot,
  onClose,
  portrait,
}: {
  shot: ProjectShot | null;
  onClose: () => void;
  portrait: boolean;
}) => {
  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [shot, onClose]);

  return (
    <AnimatePresence>
      {shot && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={shot.caption ?? "Screenshot preview"}
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <FaTimes />
          </button>
          <motion.div
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.94 }}
            className={`relative ${portrait ? "h-[88vh] aspect-[9/20]" : "h-[80vh] w-full max-w-6xl"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={shot.src}
              alt={shot.caption ?? "Screenshot"}
              fill
              sizes="100vw"
              className="rounded-xl object-contain"
            />
          </motion.div>
          {shot.caption && (
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white">
              {shot.caption}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const SectionTitle = ({ eyebrow, title, theme }: { eyebrow: string; title: string; theme: ProjectTheme }) => (
  <div className="mb-8">
    <p className={`mb-1 text-xs font-semibold uppercase tracking-widest ${THEMES[theme].text}`}>
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
  </div>
);

export default function ProjectPage({ project, prev, next }: ProjectPageProps) {
  const theme = project.theme ?? "blue";
  const t = THEMES[theme];
  const { Icon: TypeIcon, label: typeLabel } = TYPE_META[project.mediaType];
  const [active, setActive] = useState<{ shot: ProjectShot; portrait: boolean } | null>(null);
  const closeLightbox = useCallback(() => setActive(null), []);

  const appShots: ProjectShot[] =
    project.mediaType === "app"
      ? (project.screenshots ?? []).map((src) => ({ src, caption: captionFromSrc(src) }))
      : [];
  const desktopShots: ProjectShot[] =
    project.gallery ??
    (project.coverImage ?? project.docsPreviewImage
      ? [{ src: (project.coverImage ?? project.docsPreviewImage) as string, caption: "Overview" }]
      : []);
  const mobileShots = project.mobileGallery ?? [];
  const hasPreview =
    appShots.length > 0 || desktopShots.length > 0 || mobileShots.length > 0 || !!project.illustration;

  const stats = [
    ...(project.role ? [{ value: project.role, label: "My role" }] : []),
    ...(project.stats ?? []),
    ...((project.stats?.length ?? 0) < 2
      ? [
          { value: String(project.technologies.length), label: "Technologies" },
          { value: String(project.achievements.length), label: "Highlights" },
        ]
      : []),
  ].slice(0, 4);

  const url = hostOf(project.liveLink ?? project.docsLink);

  const primaryBtn =
    "inline-flex items-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 shadow-lg transition hover:scale-105 hover:bg-gray-100";
  const ghostBtn =
    "inline-flex items-center rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20";

  const repos = project.repositories ?? (project.githubLink ? [{ label: "GitHub", url: project.githubLink }] : []);

  const extras = projectExtras[project.slug];
  const pageTitle = `${extras?.seoTitle ?? project.title} - VANN Seavlong`;
  const summary = extras?.seoDescription ?? shorten(project.tagline ?? project.description);
  const pageUrl = `${SITE_URL}/projects/${project.slug}`;
  const ogImage = `${SITE_URL}${
    project.coverImage ??
    project.docsPreviewImage ??
    project.gallery?.[0]?.src ??
    "/images/og-image.jpg"
  }`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: summary,
        url: pageUrl,
        image: ogImage,
        keywords: project.technologies.join(", "),
        author: { "@type": "Person", name: "VANN Seavlong", url: SITE_URL },
        sameAs: [project.liveLink, project.githubLink, project.npmLink, project.docsLink].filter(Boolean),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Portfolio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: project.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={summary} />
        <meta name="keywords" content={[project.title, ...project.technologies].join(", ")} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={summary} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={summary} />
        <meta name="twitter:image" content={ogImage} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Navbar solid />

        {/* ---------------- Hero ---------------- */}
        <header className={`relative overflow-hidden bg-gradient-to-br ${t.hero} pb-16 pt-28 text-white sm:pt-32 lg:pb-24`}>
          <div aria-hidden className={`pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full blur-3xl ${t.glow}`} />
          <div aria-hidden className={`pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full blur-3xl ${t.glow}`} />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          <div className="container relative px-4 sm:px-6 lg:px-8">
            <Link
              href="/#experience"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
            >
              <FaChevronLeft className="h-3 w-3" /> Back to portfolio
            </Link>

            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                    <TypeIcon className="h-3 w-3" /> {typeLabel}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                    {project.duration}
                  </span>
                </div>

                <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{project.title}</h1>
                {project.company && <p className="mt-2 text-lg font-semibold text-white/80">{project.company}</p>}
                {project.tagline && <p className="mt-4 text-xl font-medium text-white/90">{project.tagline}</p>}
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">{project.description}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                      <FaExternalLinkAlt className="mr-2 h-3.5 w-3.5" /> Visit Live Site
                    </a>
                  )}
                  {project.mediaType === "app" && project.apkLink && (
                    <a href={project.apkLink} download className={primaryBtn}>
                      <FaDownload className="mr-2 h-3.5 w-3.5" /> Download APK
                    </a>
                  )}
                  {project.docsLink && (
                    <a href={project.docsLink} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                      <FaBook className="mr-2 h-3.5 w-3.5" /> Documentation
                    </a>
                  )}
                  {project.npmLink && (
                    <a href={project.npmLink} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                      <FaNpm className="mr-2 h-5 w-5" /> npm
                    </a>
                  )}
                  {repos.map((repo) => (
                    <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                      <FaGithub className="mr-2 h-4 w-4" /> {repo.label}
                    </a>
                  ))}
                </div>

                <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((s) => (
                    <div key={s.label} className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                      <dt className="text-[11px] uppercase tracking-wider text-white/60">{s.label}</dt>
                      <dd className="mt-0.5 text-lg font-bold leading-tight">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <HeroVisual project={project} />
              </motion.div>
            </div>
          </div>
        </header>

        <main className="container px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="space-y-20">
            {/* ---------------- Preview gallery ---------------- */}
            {hasPreview && (
              <motion.section {...fade} aria-labelledby="preview">
                <SectionTitle eyebrow="Preview" title="See it in action" theme={theme} />
                <h2 id="preview" className="sr-only">Preview</h2>

                {appShots.length > 0 && (
                  <div className={`-mx-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 rounded-3xl ${t.soft} py-10`}>
                    <div className="flex min-w-max justify-start gap-8 px-6 sm:justify-center">
                      {appShots.map((shot, i) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActive({ shot, portrait: true })}
                          className={`group w-40 flex-shrink-0 text-center sm:w-44 ${i % 2 ? "sm:mt-8" : ""}`}
                          aria-label={`Open ${shot.caption} screenshot`}
                        >
                          <PhoneFrame
hasStatusBar={project.mediaType === "app"}
                            src={shot.src}
                            alt={`${project.title} - ${shot.caption}`}
                            className="transition-transform duration-300 group-hover:-translate-y-2"
                          />
                          <span className="mt-3 block text-sm font-medium capitalize text-gray-600">{shot.caption}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {appShots.length === 0 && desktopShots.length > 0 && (
                  <div className={`grid gap-6 ${desktopShots.length > 1 ? "md:grid-cols-2" : ""}`}>
                    {desktopShots.map((shot, i) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActive({ shot, portrait: false })}
                        className={`group text-left ${i === 0 && desktopShots.length % 2 === 1 && desktopShots.length > 1 ? "md:col-span-2" : ""}`}
                        aria-label={`Open ${shot.caption ?? "screenshot"}`}
                      >
                        <BrowserFrame
                          src={shot.src}
                          alt={`${project.title} - ${shot.caption ?? "screenshot"}`}
                          url={url}
                          className="transition-transform duration-300 group-hover:-translate-y-1"
                        />
                        {shot.caption && <span className="mt-3 block text-sm font-medium text-gray-600">{shot.caption}</span>}
                      </button>
                    ))}
                  </div>
                )}

                {appShots.length === 0 && mobileShots.length > 0 && (
                  <div className={`mt-8 flex flex-wrap justify-center gap-8 rounded-3xl ${t.soft} py-10`}>
                    {mobileShots.map((shot) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActive({ shot, portrait: true })}
                        className="group w-36 text-center"
                        aria-label={`Open ${shot.caption ?? "mobile screenshot"}`}
                      >
                        <PhoneFrame hasStatusBar={project.mediaType === "app"} src={shot.src} alt={`${project.title} mobile`} className="transition-transform duration-300 group-hover:-translate-y-2" />
                        {shot.caption && <span className="mt-3 block text-sm font-medium text-gray-600">{shot.caption}</span>}
                      </button>
                    ))}
                  </div>
                )}

                {appShots.length === 0 && desktopShots.length === 0 && project.illustration && (
                  <div className="mx-auto max-w-4xl">
                    <IllustrationFrame src={project.illustration} alt={`${project.title} design mockup`} className={`ring-4 ${t.ring}`} />
                    <p className="mt-3 text-center text-xs text-gray-500">
                      Illustrative design mockup, not a screenshot of the final product.
                    </p>
                  </div>
                )}
              </motion.section>
            )}

            {/* No visuals at all: a friendly placeholder instead of an empty page */}
            {!hasPreview && project.mediaType === "app" && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 px-6 py-12 text-center text-gray-500">
                <FaMobileAlt className="mb-3 h-8 w-8 text-gray-400" />
                Screenshots coming soon.
              </div>
            )}

            {/* ---------------- Features ---------------- */}
            {project.features && project.features.length > 0 && (
              <motion.section {...fade}>
                <SectionTitle eyebrow="Highlights" title="What it does" theme={theme} />
                <div className={`grid gap-5 sm:grid-cols-2 ${project.features.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
                  {project.features.map((f) => {
                    const FIcon = FEATURE_ICONS[f.icon ?? "star"];
                    return (
                      <div
                        key={f.title}
                        className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                      >
                        <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${t.soft} ${t.text}`}>
                          <FIcon className="h-5 w-5" />
                        </div>
                        <h3 className="mb-1.5 font-semibold text-gray-900">{f.title}</h3>
                        <p className="text-sm leading-relaxed text-gray-600">{f.text}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.section>
            )}

            {/* ---------------- Code snippet ---------------- */}
            {project.snippet && (
              <motion.section {...fade}>
                <SectionTitle eyebrow="Under the hood" title="A taste of the code" theme={theme} />
                <TerminalFrame {...project.snippet} className="mx-auto max-w-3xl" />
              </motion.section>
            )}

            {/* ---------------- Tech + achievements ---------------- */}
            <motion.section {...fade}>
              <SectionTitle eyebrow="Stack" title="Built with" theme={theme} />
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:text-primary`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.section>

            <motion.section {...fade}>
              <SectionTitle eyebrow="Outcome" title="Key achievements" theme={theme} />
              <ol className="grid gap-4 md:grid-cols-2">
                {project.achievements.map((a, i) => (
                  <li key={a} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <span className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${t.soft} ${t.text}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-gray-700">{a}</p>
                  </li>
                ))}
              </ol>
            </motion.section>

            {/* ---------------- Future work + collaboration ---------------- */}
            {extras?.futureWork && (
              <motion.section {...fade}>
                <SectionTitle eyebrow="Roadmap" title="Future work" theme={theme} />
                <ul className="grid gap-3 sm:grid-cols-2">
                  {extras.futureWork.map((item) => (
                    <li key={item} className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                      <span aria-hidden className={`mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-current ${t.text}`} />
                      <span className="text-sm leading-relaxed text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={`mt-6 flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${t.soft}`}>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Open for collaborators</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">
                      Interested in building {project.title} with me? Ideas, design, testing and code are all welcome.
                    </p>
                  </div>
                  <div className="flex flex-shrink-0 flex-wrap gap-3">
                    <a
                      href={`mailto:seavlongvann55@gmail.com?subject=${encodeURIComponent(`Collaborate on ${project.title}`)}`}
                      className="inline-flex items-center rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105"
                    >
                      Get in touch
                    </a>
                    {repos[0] && (
                      <a
                        href={repos[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-gray-900"
                      >
                        <FaGithub className="mr-2 h-4 w-4" /> View the code
                      </a>
                    )}
                  </div>
                </div>
              </motion.section>
            )}

            {/* ---------------- Prev / next ---------------- */}
            <nav aria-label="More projects" className="grid gap-4 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={`/projects/${prev.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-primary hover:shadow-md"
                >
                  <FaChevronLeft className="text-gray-400 transition group-hover:-translate-x-1 group-hover:text-primary" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">Previous project</p>
                    <p className="font-semibold text-gray-900">{prev.title}</p>
                  </div>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link
                  href={`/projects/${next.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 text-right transition hover:border-primary hover:shadow-md sm:col-start-2"
                >
                  <div className="ml-auto">
                    <p className="text-xs uppercase tracking-wider text-gray-500">Next project</p>
                    <p className="font-semibold text-gray-900">{next.title}</p>
                  </div>
                  <FaChevronRight className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              )}
            </nav>
          </div>
        </main>

        <Lightbox shot={active?.shot ?? null} portrait={active?.portrait ?? false} onClose={closeLightbox} />
        <Footer />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: allProjects.filter(hasDetailPage).map((project) => ({
      params: { slug: project.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<ProjectPageProps> = async ({ params }) => {
  const slug = params?.slug as string;
  const pages = allProjects.filter(hasDetailPage);
  const index = pages.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return { notFound: true };
  }

  const link = (p?: ProjectItem): NavLink | null => (p ? { slug: p.slug, title: p.title } : null);

  return {
    props: {
      project: pages[index],
      prev: link(pages[index - 1]),
      next: link(pages[index + 1]),
    },
  };
};
