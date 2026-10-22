// app/jobs/[slug]/page.tsx
import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShareButtons } from "@/components/share-buttons"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { MapPin, Briefcase, Clock, Building2, DollarSign, ExternalLink, ArrowLeft, User, Calendar } from "lucide-react"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"
import { truncateText, renderDescription } from "@/lib/sanitize"

export const dynamic = "force-dynamic"

interface JobDetailPageProps {
  params: Promise<{ slug: string }>
}

async function getJob(slug: string) {
  await connectToDatabase()
  const job = await Job.findOne({ slug, isActive: true }).lean()
  if (!job) return null
  return JSON.parse(JSON.stringify(job))
}

function safeEncode(v?: string) {
  return encodeURIComponent((v || "").slice(0, 200))
}

export async function generateMetadata({ params }: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const job = await getJob(slug)

  if (!job) {
    return {
      title: "Job Not Found — hireAIble",
    }
  }

  const title = `${job.title} at ${job.company} — hireAIble`
  const description = truncateText(job.description.replace(/[#*_]/g, ""), 160)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"
  const url = `${siteUrl}/jobs/${slug}`

  // Build a dynamic OG image URL with essential fields (encoded).
  // We avoid fetching DB from the image route — we pass job data in query params.
  const skills = (job.skills || []).slice(0, 6).join(", ")
  const salaryText = job.salary
    ? job.salary.min && job.salary.max
      ? job.salary.min === job.salary.max
        ? `${job.salary.currency || "INR"} ${job.salary.min}/mo`
        : `${job.salary.currency || "INR"} ${job.salary.min}-${job.salary.max}/mo`
      : job.salary.min
      ? `${job.salary.currency || "INR"} ${job.salary.min}+/mo`
      : job.salary.max
      ? `Up to ${job.salary.currency || "INR"} ${job.salary.max}/mo`
      : ""
    : ""

  const ogImageUrl = `${siteUrl}/api/og?title=${safeEncode(job.title)}&company=${safeEncode(
    job.company
  )}&location=${safeEncode(job.location)}&skills=${safeEncode(skills)}&salary=${safeEncode(
    salaryText
  )}&logo=${safeEncode(job.logoUrl || "")}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "article",
      // point to the dynamic OG image endpoint
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${job.title} at ${job.company}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: url,
    },
  }
}

// (rest of the file unchanged — your existing JobDetailPage component stays the same)
export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params
  const job = await getJob(slug)

  if (!job) {
    notFound()
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"
  const jobUrl = `${siteUrl}/jobs/${slug}`

  const formatSalary = () => {
    if (!job.salary?.min && !job.salary?.max) return null
    const currency = job.salary.currency || "INR"
    if (job.salary.min && job.salary.max) {
      if (job.salary.min === job.salary.max) {
        return `${currency} ${job.salary.min.toLocaleString()}/month`
      }
      return `${currency} ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}/month`
    }
    if (job.salary.min) return `${currency} ${job.salary.min.toLocaleString()}+/month`
    if (job.salary.max) return `Up to ${currency} ${job.salary.max.toLocaleString()}/month`
    return null
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  const salary = formatSalary()

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.createdAt,
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
      logo: job.logoUrl || undefined,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
      },
    },
    employmentType: job.employmentType.toUpperCase().replace("-", "_"),
    jobLocationType: job.remote ? "TELECOMMUTE" : undefined,
    baseSalary: salary
      ? {
          "@type": "MonetaryAmount",
          currency: job.salary?.currency || "INR",
          value: {
            "@type": "QuantitativeValue",
            minValue: job.salary?.min,
            maxValue: job.salary?.max,
            unitText: "MONTH",
          },
        }
      : undefined,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex min-h-screen flex-col">
        <Header />

        <main className="flex-1 py-8">
          <div className="container mx-auto px-4">
            <Button variant="ghost" size="sm" className="mb-6" asChild>
              <Link href="/jobs">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Jobs
              </Link>
            </Button>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h1 className="font-heading text-3xl font-bold text-foreground">{job.title}</h1>
                      <div className="mt-2 flex items-center gap-2 text-lg text-muted-foreground">
                        <Building2 className="h-5 w-5" />
                        <span>{job.company}</span>
                      </div>
                    </div>
                    <Badge variant={job.remote ? "default" : "secondary"} className="text-sm">
                      {job.remote ? "Remote" : "On-site"}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4" />
                      <span>{job.employmentType}</span>
                    </div>
                    {(job.minExperience !== undefined || job.maxExperience !== undefined) && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>
                          {job.minExperience || 0} - {job.maxExperience || "10+"} years
                        </span>
                      </div>
                    )}
                    {salary && (
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        <span>{salary}</span>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Description */}
                <Card>
                  <CardHeader>
                    <CardTitle>Job Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      className="prose prose-sm max-w-none text-foreground dark:prose-invert"
                      dangerouslySetInnerHTML={{ __html: renderDescription(job.description) }}
                    />
                  </CardContent>
                </Card>

                {/* Requirements */}
                {job.requirements && job.requirements.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Requirements</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                        {job.requirements.map((req: string, index: number) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {/* Skills */}
                {job.skills && job.skills.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Skills</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill: string) => (
                          <Badge key={skill} variant="outline">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Apply Card */}
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Apply Now</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full" size="lg" asChild>
                      <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                        Apply for this Job
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>

                    <Separator />

                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>Posted by {job.postedBy?.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Posted on {formatDate(job.createdAt)}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">Job ID: {job._id}</div>
                    </div>

                    <Separator />

                    <div>
                      <p className="mb-3 text-sm font-medium text-foreground">Share this job</p>
                      <ShareButtons
                        url={jobUrl}
                        title="New Job Opportunity Alert! Check out the full details and apply here:"
                        description={truncateText(job.description, 100)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
