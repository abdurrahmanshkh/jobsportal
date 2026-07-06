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
  title: "Browse Jobs — hireAIble",
  description:
    "Find your next opportunity with AI-powered job search. Browse curated job listings with intelligent matching and career recommendations.",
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

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="font-heading text-3xl font-bold text-foreground">Browse Jobs</h1>
            <p className="text-muted-foreground">
              {totalCount} {totalCount === 1 ? "opportunity" : "opportunities"} found
            </p>
          </div>

          <ResumeAnalyzer />

          <div className="mb-8">
            <Suspense fallback={<div className="h-12 animate-pulse rounded-md bg-muted" />}>
              <SearchFilters />
            </Suspense>
          </div>

          <JobList jobs={jobs} />

          <div className="mt-8">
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
