import Link from "next/link"
import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShareBanner } from "@/components/share-banner"
import { JobList } from "@/components/job-list"
import { Pagination } from "@/components/pagination"
import { SearchFilters } from "@/components/search-filters"
import { ResumeAnalyzer } from "@/components/resume-analyzer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Share2, Brain, Target, TrendingUp } from "lucide-react"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"

export const dynamic = "force-dynamic"

interface HomePageProps {
  searchParams: Promise<{ page?: string }>
}

async function getLatestJobs(page = 1) {
  await connectToDatabase()
  const limit = 10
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

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-16 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              AI-Powered Job Discovery That Makes You{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                hireAIble
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
              Upload your resume for instant AI-powered job matching, career recommendations, and personalized
              opportunities that fit your profile perfectly.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-[1.02] transition-transform"
              >
                <Link href="/jobs">
                  Browse All Jobs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-2 bg-transparent hover:scale-[1.02] transition-transform">
                <Link href="/contact">Post a Job</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-b border-border py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center rounded-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 p-6 text-center dark:border-blue-800 dark:from-blue-950/30 dark:to-blue-900/20 hover:scale-[1.02] transition-transform">
                <div className="mb-4 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 p-3">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">AI Resume Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Upload your resume and get personalized job matches with career recommendations powered by advanced
                  AI.
                </p>
              </div>
              <div className="flex flex-col items-center rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100 p-6 text-center dark:border-purple-800 dark:from-purple-950/30 dark:to-purple-900/20 hover:scale-[1.02] transition-transform">
                <div className="mb-4 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 p-3">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Smart Job Matching</h3>
                <p className="text-sm text-muted-foreground">
                  AI-powered filters automatically match you with jobs that fit your skills, experience, and career
                  goals.
                </p>
              </div>
              <div className="flex flex-col items-center rounded-xl border-2 border-pink-200 bg-gradient-to-br from-pink-50 to-pink-100 p-6 text-center dark:border-pink-800 dark:from-pink-950/30 dark:to-pink-900/20 hover:scale-[1.02] transition-transform">
                <div className="mb-4 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 p-3">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Career Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Get AI-driven recommendations to improve your resume and upgrade skills for today's job market.
                </p>
              </div>
              <div className="flex flex-col items-center rounded-xl border-2 border-green-200 bg-gradient-to-br from-green-50 to-green-100 p-6 text-center dark:border-green-800 dark:from-green-950/30 dark:to-green-900/20 hover:scale-[1.02] transition-transform">
                <div className="mb-4 rounded-full bg-gradient-to-br from-green-500 to-green-600 p-3">
                  <Share2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Easy Sharing</h3>
                <p className="text-sm text-muted-foreground">
                  Share job opportunities with your network via WhatsApp, Telegram, LinkedIn, and more.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <ResumeAnalyzer />

            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Latest Jobs</h2>
                <p className="text-muted-foreground">{totalCount} opportunities available</p>
              </div>
              <Button variant="outline" asChild className="hover:scale-[1.02] transition-transform">
                <Link href="/jobs">View All</Link>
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
