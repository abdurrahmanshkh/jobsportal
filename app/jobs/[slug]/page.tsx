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
import { formatSalaryDisplay, formatSalaryTooltip } from "@/lib/salary"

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
      title: "Job Opening Not Found — hireAIble",
    }
  }

  const title = `${job.title} at ${job.company} — Verified Opening`
  const skills = (job.skills || []).slice(0, 6).join(", ")
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"
  const url = `${siteUrl}/jobs/${slug}`

  const salaryText = formatSalaryDisplay(job.salary, { compact: true, period: "mo" }) || ""

  const description = truncateText(
    `${job.title} at ${job.company} in ${job.location || "Remote"}. ${
      salaryText ? `Compensation: ${salaryText}. ` : ""
    }Key skills: ${skills || "Engineering"}. ${job.description.replace(/[#*_]/g, "")}`,
    160
  )

  const ogImageUrl = `${siteUrl}/api/og?title=${safeEncode(job.title)}&company=${safeEncode(
    job.company
  )}&location=${safeEncode(job.location)}&skills=${safeEncode(skills)}&salary=${safeEncode(
    salaryText
  )}&remote=${job.remote ? "true" : "false"}&type=${safeEncode(job.employmentType)}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${job.title} at ${job.company} | hireAIble`,
      description,
      url,
      type: "article",
      siteName: "hireAIble",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${job.title} at ${job.company} — hireAIble Verified Opening`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${job.title} at ${job.company} | hireAIble`,
      description,
      images: [ogImageUrl],
    },
  }
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params
  const job = await getJob(slug)

  if (!job) {
    notFound()
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"
  const jobUrl = `${siteUrl}/jobs/${slug}`

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  const salary = formatSalaryDisplay(job.salary, { compact: true, period: "mo" })
  const salaryTooltip = formatSalaryTooltip(job.salary)

  // Google Jobs Structured Data
  const validThroughDate = new Date(job.createdAt)
  validThroughDate.setDate(validThroughDate.getDate() + 90)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: renderDescription(job.description),
    datePosted: new Date(job.createdAt).toISOString(),
    validThrough: validThroughDate.toISOString(),
    directApply: Boolean(job.applyUrl && job.applyUrl.trim()),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
      logo: job.logoUrl || `${siteUrl}/logo.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location || "Remote",
        addressCountry: "IN",
      },
    },
    employmentType:
      job.employmentType === "Full-time"
        ? "FULL_TIME"
        : job.employmentType === "Part-time"
        ? "PART_TIME"
        : job.employmentType === "Contract"
        ? "CONTRACT"
        : job.employmentType === "Internship"
        ? "INTERN"
        : "OTHER",
    jobLocationType: job.remote ? "TELECOMMUTE" : undefined,
    applicantLocationRequirements: job.remote
      ? {
          "@type": "Country",
          name: "India",
        }
      : undefined,
    skills: job.skills,
    baseSalary: job.salary?.min
      ? {
          "@type": "MonetaryAmount",
          currency: job.salary?.currency || "INR",
          value: {
            "@type": "QuantitativeValue",
            minValue: job.salary?.min,
            maxValue: job.salary?.max || job.salary?.min,
            unitText: "MONTH",
          },
        }
      : undefined,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="flex min-h-screen flex-col bg-background">
        <Header />

        <main className="flex-1 py-10">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl w-full min-w-0">
            {/* Back Navigation */}
            <div className="mb-6">
              <Link 
                href="/jobs" 
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Opportunities Index</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 w-full min-w-0">
              {/* Main Content Column (2 Cols) */}
              <div className="lg:col-span-2 space-y-6 w-full min-w-0">
                {/* Header Overview Card */}
                <div className="studio-card p-4 sm:p-6 md:p-8 w-full min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 min-w-0">
                    <div className="flex items-start gap-3 sm:gap-4 min-w-0 flex-1">
                      {/* Monogram */}
                      <div className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground font-heading font-black text-lg sm:text-xl shadow-2xs">
                        {(job.company || "C").charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground break-words font-medium">
                          {job.company}
                        </p>
                        <h1 className="font-heading text-xl sm:text-3xl font-extrabold tracking-tight text-foreground mt-1 break-words">
                          {job.title}
                        </h1>
                      </div>
                    </div>

                    {/* Inline Status Badges: Active Opening + Remote/On-site Tag */}
                    <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-primary font-semibold border border-primary/20 bg-primary/5 rounded-full px-2.5 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        ACTIVE OPENING
                      </span>

                      <Badge 
                        variant="outline" 
                        className={`font-mono text-xs uppercase tracking-wider px-2.5 py-1 border ${
                          job.remote 
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" 
                            : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                        }`}
                      >
                        {job.remote ? "Remote" : "On-site"}
                      </Badge>
                    </div>
                  </div>

                  {/* Metadata Ribbon - Symmetrical 2x2 on mobile, 4-col on desktop */}
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 border-t border-border/80 pt-5 w-full min-w-0">
                    <div className="rounded-lg border border-border/70 bg-card p-2.5 sm:p-3 min-w-0">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-primary shrink-0" /> Location
                      </p>
                      <p className="font-heading font-bold text-sm text-foreground mt-1 truncate">{job.location}</p>
                    </div>

                    <div className="rounded-lg border border-border/70 bg-card p-2.5 sm:p-3 min-w-0">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground flex items-center gap-1">
                        <Briefcase className="h-3 w-3 text-primary shrink-0" /> Agreement
                      </p>
                      <p className="font-heading font-bold text-sm text-foreground mt-1 truncate">{job.employmentType}</p>
                    </div>

                    <div className="rounded-lg border border-border/70 bg-card p-2.5 sm:p-3 min-w-0">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3 text-primary shrink-0" /> Experience
                      </p>
                      <p className="font-heading font-bold text-sm text-foreground mt-1 truncate">
                        {job.minExperience !== undefined || job.maxExperience !== undefined
                          ? `${job.minExperience || 0} - ${job.maxExperience || "10+"} yrs`
                          : "Any"}
                      </p>
                    </div>

                    <div 
                      className="rounded-lg border border-border/70 bg-card p-2.5 sm:p-3 min-w-0"
                      title={salaryTooltip}
                    >
                      <p className="font-mono text-[11px] uppercase text-muted-foreground flex items-center gap-1">
                        <DollarSign className="h-3 w-3 text-primary shrink-0" /> Monthly Pay
                      </p>
                      <p className="font-heading font-bold text-sm text-primary dark:text-blue-400 mt-1 truncate">
                        {salary || "Competitive"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Job Description Card */}
                <div className="studio-card p-4 sm:p-6 md:p-8 space-y-4 w-full min-w-0">
                  <div className="flex items-center gap-2 border-b border-border/80 pb-3">
                    <span className="font-mono text-xs font-bold text-primary uppercase">[ ROLE SPECIFICATION ]</span>
                  </div>
                  <div
                    className="prose prose-sm max-w-none text-foreground dark:prose-invert font-sans leading-relaxed pt-2 break-words overflow-x-auto min-w-0"
                    dangerouslySetInnerHTML={{ __html: renderDescription(job.description) }}
                  />
                </div>

                {/* Requirements */}
                {job.requirements && job.requirements.length > 0 && (
                  <div className="studio-card p-4 sm:p-6 md:p-8 space-y-4 w-full min-w-0">
                    <div className="flex items-center gap-2 border-b border-border/80 pb-3">
                      <span className="font-mono text-xs font-bold text-primary uppercase">[ PREREQUISITES & QUALIFICATIONS ]</span>
                    </div>
                    <ul className="space-y-2.5 pt-2">
                      {job.requirements.map((req: string, index: number) => (
                        <li key={index} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <span className="font-mono text-primary font-bold shrink-0 mt-0.5">•</span>
                          <span className="leading-relaxed break-words min-w-0 flex-1">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Skills Chips */}
                {job.skills && job.skills.length > 0 && (
                  <div className="studio-card p-4 sm:p-6 md:p-8 space-y-4 w-full min-w-0">
                    <div className="flex items-center gap-2 border-b border-border/80 pb-3">
                      <span className="font-mono text-xs font-bold text-primary uppercase">[ TECH STACK & COMPETENCIES ]</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {job.skills.map((skill: string) => (
                        <span 
                          key={skill} 
                          className="font-mono text-xs px-3 py-1.5 rounded-md border border-border bg-card text-foreground shadow-2xs break-words"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Sidebar Action Column (1 Col) */}
              <div className="space-y-6 w-full min-w-0">
                <div className="studio-card p-4 sm:p-6 md:p-7 sticky top-24 space-y-6 w-full min-w-0">
                  {/* Verified Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-border/80">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                        Verified Listing
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground uppercase">
                      ID: {job._id?.toString().slice(-6)}
                    </span>
                  </div>

                  {/* Apply Action */}
                  {job.applyUrl && job.applyUrl.trim() !== "" ? (
                    <div className="space-y-3">
                      <Button 
                        className="w-full h-11 sm:h-12 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm whitespace-normal text-center py-2 px-3" 
                        size="lg" 
                        asChild
                      >
                        <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="justify-center">
                          <span>Apply on Company Portal</span>
                          <ExternalLink className="ml-2 h-4 w-4 shrink-0" />
                        </a>
                      </Button>
                      <p className="font-mono text-[11px] text-center text-muted-foreground">
                        Redirects to the official applicant tracking portal
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-border/70 bg-muted/30 p-3.5 text-center space-y-1">
                      <div className="flex items-center justify-center gap-1.5 text-foreground font-mono text-xs font-semibold uppercase tracking-wider">
                        <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>Walk-In / Direct Application</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Online application not required. See job description for walk-in schedule or direct contact instructions.
                      </p>
                    </div>
                  )}

                  {/* Meta Details */}
                  <div className="rounded-lg border border-border/70 bg-card p-4 font-mono text-xs text-muted-foreground divide-y divide-border/60">
                    <div className="flex items-center justify-between gap-3 pb-3">
                      <span className="text-muted-foreground shrink-0 uppercase tracking-wider text-[11px]">POSTED BY</span>
                      <span className="text-foreground font-semibold truncate text-right">{job.postedBy?.name || "Direct Recruiter"}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-3">
                      <span className="text-muted-foreground shrink-0 uppercase tracking-wider text-[11px]">PUBLISHED</span>
                      <span className="text-foreground text-right">{formatDate(job.createdAt)}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3 pt-3">
                      <span className="text-muted-foreground shrink-0 uppercase tracking-wider text-[11px]">STATUS</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold text-right shrink-0">ACCEPTING APPLICANTS</span>
                    </div>
                  </div>

                  {/* Share buttons */}
                  <div className="pt-2 border-t border-border/80 space-y-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Broadcast Opportunity
                    </p>
                    <ShareButtons
                      url={jobUrl}
                      title={`Open role: ${job.title} at ${job.company}`}
                      description={truncateText(job.description, 100)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
