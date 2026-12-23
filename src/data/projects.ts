// Project data model.
// Add a new project by appending an object to this array — the Work list,
// featured section, and case-study route all read from this single source.
// Only include fields that are actually true. Unknown fields are simply
// omitted, and the UI hides the corresponding section instead of guessing.

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  role?: string;
  year?: string;
  featured?: boolean;
  confidential?: boolean;
  features?: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Illustrative preview image for the project (AI-generated UI illustration, not a screenshot of the live product). */
  image?: string;
  /** Intrinsic pixel size of `image` (for width/height attributes, avoids layout shift). */
  imageWidth?: number;
  imageHeight?: number;
  visual: {
    accent: string; // tailwind-style hex used for gradient/border accents
    kind: "browser" | "mobile" | "dashboard";
  };
};

export const projects: Project[] = [
  {
    id: "webaudit",
    slug: "webaudit",
    title: "Auditly — Website Audit AI",
    category: "SaaS / Full-Stack Web App",
    tagline: "Technical website intelligence with deterministic scores and evidence-backed fixes.",
    description:
      "A full-stack SaaS web app that audits public websites and prioritises what to fix next. Scores are computed deterministically, not guessed by AI — every finding carries its evidence, why it matters, and how to fix it, with an AI layer that only explains verified findings.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: "https://web-auditly.vercel.app/",
    githubUrl: "https://github.com/RafayDev123/webaudit",
    image: "/auditly.webp",
    imageWidth: 1280,
    imageHeight: 427,
    features: [
      "Async audit jobs with real stage-by-stage progress",
      "Overall and category scores for performance, SEO, accessibility, security and mobile UX",
      "Findings with why it matters, how to fix it, and evidence",
      "Technology detection and audit history with trend deltas",
      "Security-focused URL validation with SSRF protections",
    ],
    visual: { accent: "#0ea5e9", kind: "dashboard" },
  },
  {
    id: "dueping",
    slug: "dueping",
    title: "DuePing",
    category: "SaaS / Invoice & Payments",
    tagline: "Invoice management, payment tracking and respectful reminders for freelancers.",
    description:
      "Invoice management, payment tracking and respectful reminder automation for freelancers, agencies and small businesses. DuePing records payments you confirm — it is not a bank or payment processor — and keeps every invoice, partial payment and follow-up in one workspace.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: "https://dueping-kohl.vercel.app/",
    githubUrl: "https://github.com/RafayDev123/DuePing",
    image: "/dueping.webp",
    imageWidth: 1280,
    imageHeight: 853,
    features: [
      "Invoice editor with live preview, PDF export and private client links",
      "Payment ledger with partial payments, reversals and corrections",
      "Scheduled reminders with 3-language templates, quiet hours and timezones",
      "WhatsApp click-to-chat follow-ups, including Urdu / Roman Urdu templates",
      "Client portal, 8 report types, audit log and CSV import",
    ],
    visual: { accent: "#14b8a6", kind: "dashboard" },
  },
  {
    id: "pixeltrace",
    slug: "pixeltrace",
    title: "PixelTrace",
    category: "Web Tool / Image Intelligence",
    tagline: "Inspect what is really inside an image — EXIF, IPTC, XMP and forensic signals.",
    description:
      "An image intelligence and metadata analyser. Upload one or many images and inspect the EXIF, IPTC, XMP, ICC and file-structure metadata embedded in them, with transparent rule-based forensic indicators, SHA-256 fingerprints and duplicate detection. It reports only what is in the file — it never guesses a device, photographer or location, and never declares an image authentic or fake.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: "https://pixeltrace.vercel.app/",
    githubUrl: "https://github.com/RafayDev123/PixelTrace",
    image: "/pixeltrace.webp",
    imageWidth: 1280,
    imageHeight: 853,
    features: [
      "Drag-and-drop and bulk upload with per-file status and retry",
      "Metadata in 8 explorable sections, with search, copy and raw JSON",
      "15+ forensic rules, each with evidence, explanation and limitations",
      "SHA-256 fingerprints and duplicate detection",
      "Serial numbers and GPS hidden by default; JSON, CSV and PDF reports",
    ],
    visual: { accent: "#8b5cf6", kind: "browser" },
  },
  {
    id: "saas-fusion",
    slug: "saas-fusion",
    title: "SaaS Fusion",
    category: "SaaS Dashboard / Commerce",
    tagline: "A premium storefront and analytics hub that blends product discovery with admin control.",
    description:
      "A polished SaaS dashboard and storefront concept combining product discovery, secure auth, live analytics, and admin workflows in one responsive experience.",
    technologies: ["React", "Material UI", "Tailwind CSS", "Bootstrap", "JavaScript"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: "https://stalwart-chebakia-d07da2.netlify.app/",
    features: [
      "Glassmorphism-inspired dashboard UI",
      "Secure onboarding and auth flow",
      "Live KPI cards and analytics widgets",
      "Product search, filters, and browsing",
      "Admin management and commerce operations",
    ],
    image: "/saas-fusion.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#7c3aed", kind: "dashboard" },
  },
  {
    id: "news-app",
    slug: "news-app",
    title: "News App",
    category: "React Application",
    tagline: "Fast, category-driven news reading built on live APIs.",
    description:
      "A React-powered news application focused on speed and a seamless reading experience, pulling live articles from a REST news API.",
    technologies: ["React", "JavaScript", "REST APIs"],
    role: "Frontend Developer",
    featured: true,
    features: [
      "API-driven article fetching",
      "Category-based navigation",
      "Up-to-date content",
      "Responsive interface across breakpoints",
    ],
    image: "/news-app.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#6366f1", kind: "browser" },
  },
  {
    id: "smit-dashboard",
    slug: "smit-dashboard",
    title: "SMIT Dashboard",
    category: "Data Dashboard",
    tagline: "A clear, responsive dashboard for day-to-day data management.",
    description:
      "A responsive data-management dashboard with clear visualizations built to support quicker, more confident decision-making.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend Developer",
    featured: true,
    image: "/smit-dashboard.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#22d3ee", kind: "dashboard" },
  },
  {
    id: "executive-chauffeur",
    slug: "executive-chauffeur-service",
    title: "Executive Chauffeur Service",
    category: "Marketing Website",
    tagline: "A premium brand site for a punctual, client-first chauffeur service.",
    description:
      "A responsive marketing website for a premium chauffeur brand, built to emphasize punctuality and client-focused service.",
    technologies: ["HTML5", "CSS3", "Bootstrap"],
    role: "Frontend Developer",
    featured: true,
    image: "/executive-chauffeur.webp",
    imageWidth: 1280,
    imageHeight: 549,
    visual: { accent: "#f59e0b", kind: "browser" },
  },
  {
    id: "medical-webpage",
    slug: "medical-webpage",
    title: "Medical Webpage",
    category: "Healthcare Website",
    tagline: "A calmer, patient-friendly way to navigate healthcare information.",
    description:
      "A responsive healthcare website centered around usability and patient-friendly navigation.",
    technologies: ["HTML5", "CSS3"],
    role: "Frontend Developer",
    image: "/medical-webpage.webp",
    imageWidth: 1280,
    imageHeight: 427,
    visual: { accent: "#34d399", kind: "browser" },
  },
  {
    id: "aitheos",
    slug: "aitheos",
    title: "AITHEOS",
    category: "Brand Website",
    tagline: "A modern digital identity for a technology-focused brand.",
    description:
      "A modern digital-brand website for a technology-focused company, built with an emphasis on clarity and visual identity.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend Developer",
    image: "/aitheos.webp",
    imageWidth: 1280,
    imageHeight: 427,
    visual: { accent: "#818cf8", kind: "browser" },
  },
  {
    id: "ar-business",
    slug: "ar-business",
    title: "AR Business",
    category: "Product Catalogue",
    tagline: "A structured catalogue-style site for browsing products.",
    description:
      "A business-facing product catalogue website focused on clear structure and easy browsing.",
    technologies: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    role: "Frontend Developer",
    image: "/ar-business.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#f472b6", kind: "browser" },
  },
  {
    id: "beeptool",
    slug: "beeptool",
    title: "BeepTool",
    category: "Web Tool / UI",
    tagline: "A focused UI for a single-purpose web tool.",
    description:
      "A UI-focused web tool built with an emphasis on a clean, usable interface.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    role: "Frontend Developer",
    image: "/beeptool.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#60a5fa", kind: "dashboard" },
  },
  {
    id: "clean-phone",
    slug: "clean-phone",
    title: "Clean Phone",
    category: "Service Website",
    tagline: "A service-brand site built to be simple and easy to act on.",
    description:
      "A service website built around a clear call-to-action and simple navigation.",
    technologies: ["HTML5", "CSS3", "Bootstrap"],
    role: "Frontend Developer",
    image: "/clean-phone.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#a78bfa", kind: "browser" },
  },
  {
    id: "royal-vapoo-store",
    slug: "royal-vapoo-store",
    title: "Royal Vapoo Store",
    category: "Retail / Brand Page",
    tagline: "A retail brand page built to present products cleanly.",
    description:
      "A retail brand page focused on product presentation and a straightforward shopping-adjacent layout.",
    technologies: ["HTML5", "CSS3", "Bootstrap"],
    role: "Frontend Developer",
    image: "/royal-vapoo-store.webp",
    imageWidth: 1280,
    imageHeight: 853,
    visual: { accent: "#fb7185", kind: "mobile" },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  return { next, previous };
}

export const featuredProjects = projects.filter((p) => p.featured);
