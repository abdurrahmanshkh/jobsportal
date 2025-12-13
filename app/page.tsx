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
import { ArrowRight, Briefcase, Users, Share2, Sparkles } from "lucide-react"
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
        <section className="border-b border-border bg-gradient-to-b from-muted/50 to-background py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              AI-Powered Job Discovery That Makes You{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                hireAIble
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
              Upload your resume for instant AI-powered job matching, career recommendations, and personalized
              opportunities that fit your profile perfectly.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/jobs">
                  Browse All Jobs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/admin">Post a Job</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-b border-border py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-4">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 p-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">AI Resume Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Upload your resume and get personalized job matches with career recommendations powered by AI.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Curated Listings</h3>
                <p className="text-sm text-muted-foreground">
                  Every job is hand-picked and verified by professionals in the industry.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Referral Network</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with opportunities shared by professionals who can refer you.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Share2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Easy Sharing</h3>
                <p className="text-sm text-muted-foreground">
                  Share jobs with your network via WhatsApp, Telegram, and more.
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
              <Button variant="outline" asChild>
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
