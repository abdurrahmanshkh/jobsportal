import { Suspense } from "react"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JobList } from "@/components/job-list"
import { Pagination } from "@/components/pagination"
import { SearchFilters } from "@/components/search-filters"
import { ResumeAnalyzer } from "@/components/resume-analyzer"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"
import type { FilterQuery } from "mongoose"
import type { IJob } from "@/models/Job"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Browse Verified Tech Jobs & Engineering Openings",
  description:
    "Explore curated engineering, product, and leadership openings on hireAIble. Filter by exact monthly pay (₹/mo), remote preference, tech stack, and experience. Updated live.",
  alternates: {
    canonical: "/jobs",
  },
  openGraph: {
    title: "Browse Verified Tech Jobs & Engineering Openings | hireAIble",
    description:
      "Explore curated technical openings. Filter by exact monthly compensation, tech stack, and remote preferences.",
    url: "/jobs",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "hireAIble — Browse Verified Tech Jobs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse Verified Tech Jobs & Engineering Openings | hireAIble",
    description:
      "Explore curated technical openings. Filter by exact monthly compensation, tech stack, and remote preferences.",
    images: ["/og-image.jpg"],
  },
}

interface JobsPageProps {
  searchParams: Promise<{
    q?: string
    location?: string
    remote?: string
    employmentType?: string
    minExperience?: string
    maxExperience?: string
    salaryMin?: string
    page?: string
    sort?: string
  }>
}

async function getJobs(params: {
  q?: string
  location?: string
  remote?: string
  employmentType?: string
  minExperience?: string
  maxExperience?: string
  salaryMin?: string
  page?: string
  sort?: string
}) {
  await connectToDatabase()

  const page = Number.parseInt(params.page || "1", 10)
  const limit = 10
  const skip = (page - 1) * limit

  const filter: FilterQuery<IJob> = { isActive: true }

  // Text search
  if (params.q) {
    filter.$text = { $search: params.q }
  }

  // Location filter
  if (params.location) {
    filter.location = { $regex: params.location, $options: "i" }
  }

  // Remote filter
  if (params.remote === "true") {
    filter.remote = true
  }

  // Employment type filter
  if (params.employmentType && params.employmentType !== "all") {
    filter.employmentType = params.employmentType
  }

  // Experience filter
  if (params.minExperience) {
    filter.maxExperience = { $gte: Number.parseInt(params.minExperience) }
  }
  if (params.maxExperience) {
    filter.minExperience = { $lte: Number.parseInt(params.maxExperience) }
  }

  // Salary filter
  if (params.salaryMin) {
    filter["salary.max"] = { $gte: Number.parseInt(params.salaryMin) }
  }

  // Sort options
  let sortQuery: Record<string, 1 | -1 | { $meta: "textScore" }> = { createdAt: -1 }
  if (params.sort === "relevant" && params.q) {
    sortQuery = { score: { $meta: "textScore" }, createdAt: -1 }
  }

  const [jobs, totalCount] = await Promise.all([
    params.q
      ? Job.find(filter, { score: { $meta: "textScore" } })
          .sort(sortQuery)
          .skip(skip)
          .limit(limit)
          .lean()
      : Job.find(filter).sort(sortQuery).skip(skip).limit(limit).lean(),
    Job.countDocuments(filter),
  ])

  return {
    jobs: JSON.parse(JSON.stringify(jobs)),
    totalPages: Math.ceil(totalCount / limit),
    totalCount,
    currentPage: page,
  }
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams
  const { jobs, totalPages, totalCount, currentPage } = await getJobs(params)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "hireAIble Verified Tech Jobs",
    description: "Curated active tech openings matching verified standards.",
    numberOfItems: jobs.length,
    itemListElement: jobs.map((job: IJob, index: number) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${job.title} at ${job.company}`,
      url: `${siteUrl}/jobs/${job.slug}`,
    })),
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />

      <main className="flex-1 py-10 w-full min-w-0">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl w-full min-w-0">
          {/* Editorial Page Header */}
          <div className="mb-8 border-b border-border/80 pb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                [ INDEX // VERIFIED ROLES ]
              </span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Updated in real-time
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h1 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Browse Opportunities
                </h1>
                <p className="font-sans text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
                  Curated engineering, product, and leadership openings indexed across tech ecosystems. Filter manually or parse against your credentials.
                </p>
              </div>
              <div className="self-start sm:self-auto shrink-0 font-mono text-xs px-3 py-1.5 rounded-md border border-border bg-card text-foreground">
                <span className="font-bold text-primary">{totalCount}</span> {totalCount === 1 ? "OPEN ROLE" : "OPEN ROLES"}
              </div>
            </div>
          </div>

          <ResumeAnalyzer />

          <div className="mb-8">
            <Suspense fallback={<div className="h-12 animate-pulse rounded-lg bg-muted border border-border" />}>
              <SearchFilters />
            </Suspense>
          </div>

          <JobList jobs={jobs} />

          <div className="mt-10">
            <Suspense fallback={null}>
              <Pagination currentPage={currentPage} totalPages={totalPages} />
            </Suspense>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

