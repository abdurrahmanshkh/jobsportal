import Link from "next/link"
import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShareBanner } from "@/components/share-banner"
import { JobList } from "@/components/job-list"
import { Pagination } from "@/components/pagination"
import { SearchFilters } from "@/components/search-filters"
import { ResumeAnalyzer } from "@/components/resume-analyzer"
import { WhatsNewModal } from "@/components/whats-new-modal"
import { Button } from "@/components/ui/button"
import { ArrowRight, Share2, Brain, Target, TrendingUp, Sparkles } from "lucide-react"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"

import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "hireAIble — AI Job Search, ATS Resume Analyzer & Curated Tech Roles",
  description:
    "Discover verified engineering, product, and leadership jobs on hireAIble. Upload your resume for AI-driven ATS score auditing, skill gap diagnosis, and instant role matching calibrated to monthly salary.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "hireAIble — AI Job Search & Verified Opportunities",
    description:
      "Bypass generic job boards. Upload your resume or prompt our AI engine to uncover curated opportunities calibrated to your exact salary, seniority, and stack.",
    url: "/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "hireAIble — Smarter job discovery. A brighter career ahead.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "hireAIble — AI Job Search & Verified Opportunities",
    description:
      "Bypass generic job boards. Upload your resume or prompt our AI engine to uncover curated opportunities calibrated to your exact salary, seniority, and stack.",
    images: ["/og-image.jpg"],
  },
}

interface HomePageProps {
  searchParams: Promise<{ page?: string }>
}

async function getLatestJobs(page = 1) {
  await connectToDatabase()
  const limit = 12
  const skip = (page - 1) * limit

  const [jobs, totalCount] = await Promise.all([
    Job.find({ isActive: true }).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Job.countDocuments({ isActive: true }),
  ])

  return {
    jobs: JSON.parse(JSON.stringify(jobs)),
    totalPages: Math.ceil(totalCount / limit),
    totalCount,
  }
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams
  const currentPage = Number.parseInt(params.page || "1", 10)
  const { jobs, totalPages, totalCount } = await getLatestJobs(currentPage)

  return (
    <div className="flex min-h-screen flex-col">
      <ShareBanner />
      <Header />
      <WhatsNewModal />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative border-b border-border bg-card/40 py-16 md:py-24 bg-grid-pattern overflow-hidden">
          {/* Subtle architectural ambient accent */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
          
          <div className="container relative mx-auto px-4 text-center sm:px-6 max-w-7xl w-full min-w-0">
            {/* Live Status Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-border bg-background px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-mono text-muted-foreground shadow-xs max-w-full">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="font-semibold text-foreground">{totalCount} Live Verified Roles</span>
              <span className="text-muted-foreground/60 hidden xs:inline">•</span>
              <Link href="/updates" className="hover:text-primary transition-colors inline-flex items-center gap-1 text-foreground/80 hover:text-foreground">
                <span className="text-indigo-500 dark:text-indigo-400 font-semibold">v2.0 Live</span>
                <Sparkles className="h-3 w-3 text-indigo-400" />
              </Link>
            </div>

            {/* Headline */}
            <h1 className="font-heading mt-6 text-balance text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground break-words">
              Job discovery engineered for{" "}
              <span className="relative inline-block text-primary">
                hireAIble
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-secondary/30 rounded-full" />
              </span>{" "}
              talent.
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-4 sm:mt-5 max-w-2xl text-pretty text-sm sm:text-lg md:text-xl text-muted-foreground">
              Bypass generic job boards. Upload your resume or prompt our AI engine to uncover curated opportunities calibrated to your exact salary, seniority, and stack.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <Button
                size="lg"
                asChild
                className="h-11 sm:h-12 bg-primary px-6 text-primary-foreground font-medium shadow-xs hover:bg-primary/90 w-full sm:w-auto"
              >
                <Link href="/jobs" className="gap-2 justify-center">
                  Browse All Opportunities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-11 sm:h-12 border-border bg-background px-6 text-foreground font-medium shadow-xs hover:bg-muted w-full sm:w-auto"
              >
                <Link href="/contact" className="justify-center">Post a Role</Link>
              </Button>
            </div>

            {/* Instant Category Chips */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Trending:</span>
              {[
                { label: "Remote Only", query: "remote=true" },
                { label: "React / Frontend", query: "q=React" },
                { label: "Node.js / Backend", query: "q=Node.js" },
                { label: "Full Stack", query: "q=Full+Stack" },
                { label: "UI/UX Design", query: "q=Design" },
              ].map((chip) => (
                <Link
                  key={chip.label}
                  href={`/jobs?${chip.query}`}
                  className="rounded-md border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Features Section */}
        <section className="border-b border-border bg-background py-16 sm:py-20 w-full min-w-0">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl w-full min-w-0">
            <div className="mb-12 flex flex-col items-center text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                Precision Recruitment Intelligence
              </span>
              <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
                Built to elevate your career search.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full min-w-0">
              {/* Feature 1: Large Bento Card (Span 2) */}
              <div className="studio-card md:col-span-2 rounded-xl p-5 sm:p-8 flex flex-col justify-between w-full min-w-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary/10 text-primary">
                      <Brain className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground border border-border rounded px-2 py-0.5">
                      GEMINI-POWERED
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Deep Resume & Skill Gap Diagnostics
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-xl">
                    Our AI models analyze your experience against FAANG and multinational standards. Receive an objective 0–100 quality score, strategic certifications, and targeted missing competencies to upgrade your candidacy.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-border/80">
                  <span className="font-mono text-xs text-muted-foreground">Capabilities:</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">PDF Extraction</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">Salary Benchmarking</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">Actionable Advice</span>
                </div>
              </div>

              {/* Feature 2: Smart Filter Matching */}
              <div className="studio-card rounded-xl p-5 sm:p-8 flex flex-col justify-between w-full min-w-0">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/10 text-secondary mb-4">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Smart Multi-Axis Search
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Filter by exact monthly compensation (₹/mo), remote preference, years of experience, and tech stacks with zero irrelevant filler.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/80 flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <span>✓ Monthly Net Compensation Filter</span>
                </div>
              </div>

              {/* Feature 3: Career Growth Ticker */}
              <div className="studio-card rounded-xl p-5 sm:p-8 flex flex-col justify-between w-full min-w-0">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-emerald-500/10 text-emerald-600 mb-4">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Actionable Upskilling Insights
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Identifies exactly which frameworks, cloud certs, or system design skills unlock the next salary bracket for your target role.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/80 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <span>Industry-tested rubrics</span>
                </div>
              </div>

              {/* Feature 4: Verified Network Sharing (Span 2) */}
              <div className="studio-card md:col-span-2 rounded-xl p-5 sm:p-8 flex flex-col justify-between w-full min-w-0">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary/10 text-primary">
                      <Share2 className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground border border-border rounded px-2 py-0.5">
                      SEAMLESS COMMUNITY
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Instant Multi-Channel Job Dissemination
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground max-w-xl">
                    Share verified roles across WhatsApp groups, Telegram tech communities, LinkedIn, and Twitter with auto-generated rich metadata cards.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-border/80">
                  <span className="font-mono text-xs text-muted-foreground">Networks:</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">WhatsApp</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">LinkedIn</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">Telegram</span>
                  <span className="rounded bg-muted px-2 py-0.5 text-xs font-mono text-foreground">OpenGraph Cards</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs Section */}
        <section className="py-14 sm:py-18 w-full min-w-0">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl w-full min-w-0">
            <ResumeAnalyzer />

            <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-14 pt-4 border-t border-border">
              <div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <h2 className="font-heading text-xl sm:text-3xl font-bold text-foreground">Verified Opportunities</h2>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 shrink-0 whitespace-nowrap">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                    </span>
                    <span>{totalCount} LIVE</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Actively hiring positions matching our verified quality criteria
                </p>
              </div>
              <Button variant="outline" asChild className="border-border hover:bg-muted shrink-0 font-mono text-xs uppercase tracking-wider w-full sm:w-auto">
                <Link href="/jobs" className="gap-1.5 justify-center">
                  Browse Full Directory
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>


            <div className="mb-8">
              <Suspense fallback={<div className="h-12 animate-pulse rounded-md bg-muted" />}>
                <SearchFilters />
              </Suspense>
            </div>

            <JobList jobs={jobs} />

            <div className="mt-8">
              <Suspense fallback={null}>
                <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/" />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
