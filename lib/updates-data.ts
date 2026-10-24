export interface UpdateFeature {
  id: string
  title: string
  description: string
  category: "ai" | "ui" | "mobile" | "brand" | "admin"
  badge: "Major" | "Enhanced" | "New" | "Refined"
  highlights: string[]
}

export interface ReleaseNote {
  version: string
  title: string
  tagline: string
  date: string
  isLatest: boolean
  metrics: {
    label: string
    value: string
  }[]
  features: UpdateFeature[]
}

export const CURRENT_RELEASE_VERSION = "v2.0.0"

export const RELEASES: ReleaseNote[] = [
  {
    version: "v2.0.0",
    title: "The Intelligence & Design Overhaul",
    tagline: "Gemini 3.5 Flash upgrade, full dark mode with theme toggle, architectural studio UI, 100% mobile responsiveness, and high-visibility social link previews.",
    date: "October 2026",
    isLatest: true,
    metrics: [
      { label: "Core AI Engine", value: "Gemini 3.5 Flash" },
      { label: "Career Fields", value: "17+ Supported" },
      { label: "Mobile Experience", value: "Fast & Smooth" },
      { label: "Link Previews", value: "Rich & Shareable" },
    ],
    features: [
      {
        id: "gemini-3-5",
        title: "Gemini 3.5 Flash AI Engine & Adaptive Rubrics",
        description: "Upgraded our underlying AI inference model from Gemini 2.0 Flash to Gemini 3.5 Flash. The engine now applies specialized FAANG-caliber rubrics across 17+ domain disciplines with strict structured JSON output.",
        category: "ai",
        badge: "Major",
        highlights: [
          "17+ domain rubrics (Software, Data/ML, DevOps, Product, Design, Sales, Marketing, Healthcare, etc.)",
          "Deeper ATS score breakdown with actionable missing keywords & certifications",
          "Automated structured job extraction from LinkedIn/WhatsApp posts for admins",
          "Instant client-side PDF and image OCR extraction with zero server latency",
        ],
      },
      {
        id: "dark-mode",
        title: "Full Dark Mode & Theme Toggle",
        description: "Introduced a native dark theme and seamless theme switching across the entire platform. Designed with deep obsidian surfaces, calibrated high contrast, and smooth micro-animated toggles.",
        category: "ui",
        badge: "Major",
        highlights: [
          "1-click Sun/Moon toggle in the desktop and mobile header",
          "Segmented appearance control (Light, Dark, System) in the mobile drawer",
          "Deep obsidian background (#0B0C0E) with elevated physical card depth",
          "Persistent theme state remembered across visits with zero flash on load",
        ],
      },
      {
        id: "studio-ui",
        title: "Architectural Studio UI & Visual Hierarchy",
        description: "Re-engineered the visual language of hireAIble into a modern, aesthetic engineering studio. Replaced generic templates with curated typography, subtle architectural grid accents, and calibrated light/dark contrast.",
        category: "ui",
        badge: "Major",
        highlights: [
          "Typography pairing with Outfit, Plus Jakarta Sans, and JetBrains Mono",
          "Custom studio card surfaces with refined glassmorphic borders",
          "Live verified telemetry badge with animated heartbeat indicator",
          "Full WCAG 2.2 AA compliant contrast across both light and dark themes",
        ],
      },
      {
        id: "mobile-ergonomics",
        title: "Complete Mobile-First Responsive Overhaul",
        description: "Eliminated all horizontal scroll clipping and text truncation across narrow devices. Every layout, card, and interaction is ergonomically tuned for screens down to 320px width.",
        category: "mobile",
        badge: "Enhanced",
        highlights: [
          "Zero horizontal overflow across all pages and viewports",
          "Symmetrical 2x2 metadata ribbon on individual job detail pages",
          "Inline 'ACTIVE OPENING' and 'REMOTE' status pills for optimal space efficiency",
          "Smart salary formatting with compact 'K' notation (e.g. ₹33.3K - 50K/mo)",
          "Touch-friendly 44px minimum target areas for navigation and modal controls",
        ],
      },
      {
        id: "brand-identity",
        title: "Official Brand Identity & Dynamic Social Sharing",
        description: "Introduced the verified hireAIble visual branding along with high-impact social sharing cards designed to stand out on WhatsApp, LinkedIn, and Twitter feeds.",
        category: "brand",
        badge: "New",
        highlights: [
          "New official hireAIble brand logo seamlessly integrated across all pages",
          "Custom 1200x630 OpenGraph art for root portal link sharing",
          "Dynamic server-rendered OG images for each job opening with high-contrast text",
          "1-click native WhatsApp, LinkedIn, Twitter, and clipboard sharing",
        ],
      },
      {
        id: "admin-operations",
        title: "Streamlined Admin Job Operations Console",
        description: "Revamped the /admin dashboard job table to eliminate horizontal scrolling on desktop and laptop displays, providing direct single-click actions for fast hiring management.",
        category: "admin",
        badge: "Refined",
        highlights: [
          "High-density 5-column layout focusing on essential job details",
          "Direct single-click Edit and Delete buttons on every row (no popup dropdowns)",
          "Built-in deletion safety confirmation modal to prevent accidental removal",
          "Constrained max-width login view for widescreen monitors",
        ],
      },
    ],
  },
  {
    version: "v1.0.0",
    title: "hireAIble Initial Launch & AI Diagnostics",
    tagline: "Verified tech job directory with salary transparency, initial AI resume scoring, natural language role matching, and Google JobPosting structured data.",
    date: "December 2025",
    isLatest: false,
    metrics: [
      { label: "Core AI Engine", value: "Gemini 2.0 Flash" },
      { label: "OCR & Document Parser", value: "Tesseract.js & PDF.js" },
      { label: "Verified Roles", value: "Tech & Product" },
      { label: "Search & SEO", value: "JSON-LD & Filters" },
    ],
    features: [
      {
        id: "v1-resume",
        title: "AI Resume Analysis & Skills Diagnostics",
        description: "Initial release of AI resume scoring, quality grading, missing skills detection, and automated job filtering based on candidate experience.",
        category: "ai",
        badge: "Major",
        highlights: [
          "Gemini 2.0 Flash integration for rapid resume scoring",
          "Client-side PDF and image OCR extraction",
          "Automated job filtering aligned with extracted candidate skills",
        ],
      },
      {
        id: "v1-search",
        title: "Natural Language Role Matching",
        description: "Allowed job seekers to describe their ideal role in plain English and match with indexed vacancies across tech domains.",
        category: "ui",
        badge: "New",
        highlights: [
          "Semantic job query expansion",
          "Mobile-friendly search bar with real-time filters",
        ],
      },
      {
        id: "v1-core",
        title: "Core Job Portal & Admin Operations",
        description: "Public verified job directory with salary transparency, remote work filters, full-text search, and authenticated admin posting console.",
        category: "admin",
        badge: "New",
        highlights: [
          "Full-text search across titles, companies, and requirements",
          "JWT-authenticated admin management with rate-limiting",
          "CSV data export and automated Google JobPosting schema indexation",
        ],
      },
    ],
  },
]

export const CATEGORY_LABELS: Record<UpdateFeature["category"], { name: string; color: string }> = {
  ai: { name: "AI Intelligence", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30" },
  ui: { name: "UI/UX Redesign", color: "text-sky-400 bg-sky-500/10 border-sky-500/30" },
  mobile: { name: "Mobile & Ergonomics", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  brand: { name: "Branding & Social", color: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  admin: { name: "Admin Operations", color: "text-purple-400 bg-purple-500/10 border-purple-500/30" },
}
