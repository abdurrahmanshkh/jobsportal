import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { UpdatesClientView } from "@/components/updates-client-view"
import { Sparkles } from "lucide-react"
import { CURRENT_RELEASE_VERSION } from "@/lib/updates-data"

export const metadata: Metadata = {
  title: "What's New in hireAIble — Product Updates, Changelog & Release Notes",
  description:
    "Explore the latest updates to hireAIble: Gemini 3.5 Flash upgrade, architectural studio UI redesign, 100% mobile-first responsiveness, and enhanced ATS resume auditing.",
  alternates: {
    canonical: "/updates",
  },
  openGraph: {
    title: "What's New in hireAIble — Gemini 3.5 Flash & Studio UI Overhaul",
    description:
      "Explore the latest updates to hireAIble: Gemini 3.5 Flash AI diagnostics, studio UI redesign, 100% mobile responsiveness, and enhanced ATS resume auditing.",
    url: "/updates",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "hireAIble Product Updates — Gemini 3.5 Flash & Studio UI Overhaul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What's New in hireAIble — Gemini 3.5 Flash & Studio UI Overhaul",
    description:
      "Explore the latest updates to hireAIble: Gemini 3.5 Flash AI diagnostics, studio UI redesign, 100% mobile responsiveness, and enhanced ATS resume auditing.",
    images: ["/og-image.jpg"],
  },
}

export default function UpdatesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1 py-10 md:py-16 w-full min-w-0">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl w-full min-w-0">
          {/* Studio Header & Telemetry */}
          <div className="mb-10 text-center sm:text-left border-b border-border/80 pb-8">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                [ TELEMETRY // PRODUCT CHANGELOG ]
              </span>
              <span className="h-1 w-1 rounded-full bg-border hidden sm:inline-block" />
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{CURRENT_RELEASE_VERSION} LIVE</span>
              </div>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              Continuous Innovation.{" "}
              <span className="relative inline-block text-primary">
                Engineered for Talent.
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-secondary/30 rounded-full" />
              </span>
            </h1>

            <p className="font-sans text-sm sm:text-base md:text-lg text-muted-foreground mt-3 max-w-3xl leading-relaxed">
              All notable product milestones, AI model upgrades, and design enhancements engineered into the hireAIble verified job intelligence portal.
            </p>
          </div>

          {/* Client-side interactive view with filters and sharing */}
          <UpdatesClientView />
        </div>
      </main>

      <Footer />
    </div>
  )
}
