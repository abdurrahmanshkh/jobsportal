import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Linkedin, Github, Briefcase, MessageSquare, Globe, ArrowUpRight, CheckCircle2 } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact & Dispatch | Hire Verified Tech Talent",
  description:
    "Connect directly with the hireAIble editorial desk to feature verified engineering roles, discuss recruitment partnerships, or submit telemetry feedback.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Dispatch | hireAIble",
    description: "Priority recruitment dispatch and engineering candidate support on hireAIble.",
    url: "/contact",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "hireAIble — Contact & Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Dispatch | hireAIble",
    description: "Priority recruitment dispatch and engineering candidate support on hireAIble.",
    images: ["/og-image.jpg"],
  },
}

export default function ContactPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "hireAIble Contact & Dispatch",
    url: `${siteUrl}/contact`,
    description: "Direct communications for candidate support and hiring team job listings.",
    mainEntity: {
      "@type": "Organization",
      name: "hireAIble",
      url: siteUrl,
      email: "as31@somaiya.edu",
      telephone: "+91-96533-32540",
    },
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative border-b border-border/80 bg-grid-pattern py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-mono text-muted-foreground shadow-2xs mb-4">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>[ COMMUNICATIONS // DISPATCH ]</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Direct Contact & Support
            </h1>
            <p className="mx-auto mt-3 max-w-2xl font-sans text-base text-muted-foreground">
              Have an issue, recommendation, or wish to list verified tech positions? Reach out through direct channels below.
            </p>
          </div>
        </section>

        {/* Contact Deck */}
        <section className="py-12 sm:py-16">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6 w-full min-w-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-w-0">
              {/* Direct Inquiries Card */}
              <div className="studio-card p-4 sm:p-6 md:p-7 space-y-5 w-full min-w-0 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-border/80 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary uppercase">[ DIRECT CHANNELS ]</span>
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-muted-foreground">EST RESPONSE &lt; 24H</span>
                </div>

                <div className="space-y-3">
                  <a
                    href="mailto:as31@somaiya.edu"
                    className="flex items-center justify-between rounded-lg border border-border/80 bg-card p-3.5 sm:p-4 transition-all hover:border-primary/50 hover:bg-muted/40 group min-w-0"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground group-hover:text-primary transition-colors">
                        <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Direct Mail</p>
                        <p className="font-heading text-sm font-bold text-foreground truncate">as31@somaiya.edu</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>

                  <a
                    href="tel:+919653332540"
                    className="flex items-center justify-between rounded-lg border border-border/80 bg-card p-3.5 sm:p-4 transition-all hover:border-primary/50 hover:bg-muted/40 group min-w-0"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground group-hover:text-primary transition-colors">
                        <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Voice Line</p>
                        <p className="font-heading text-sm font-bold text-foreground truncate">+91 96533 32540</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>

                  <a
                    href="https://wa.me/919653332540"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-border/80 bg-card p-3.5 sm:p-4 transition-all hover:border-emerald-500/50 hover:bg-muted/40 group min-w-0"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-emerald-600 transition-colors">
                        <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">WhatsApp Instant</p>
                        <p className="font-heading text-sm font-bold text-foreground truncate">Chat on WhatsApp</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald-600 transition-colors shrink-0 ml-2" />
                  </a>
                </div>
              </div>

              {/* Verified Network Card */}
              <div className="studio-card p-4 sm:p-6 md:p-7 space-y-5 w-full min-w-0 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-border/80 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary uppercase">[ VERIFIED PROFILES ]</span>
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-muted-foreground">AUTHOR PROFILES</span>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://abdurrahmanshkh.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-border/80 bg-card p-3.5 sm:p-4 transition-all hover:border-primary/50 hover:bg-muted/40 group min-w-0"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground group-hover:text-primary transition-colors">
                        <Globe className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Engineering Portfolio</p>
                        <p className="font-heading text-sm font-bold text-foreground truncate">abdurrahmanshkh.vercel.app</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/abdurrahmanshkh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-border/80 bg-card p-3.5 sm:p-4 transition-all hover:border-primary/50 hover:bg-muted/40 group min-w-0"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground group-hover:text-primary transition-colors">
                        <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Professional Network</p>
                        <p className="font-heading text-sm font-bold text-foreground truncate">linkedin.com/in/abdurrahmanshkh</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>

                  <a
                    href="https://github.com/abdurrahmanshkh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-border/80 bg-card p-3.5 sm:p-4 transition-all hover:border-primary/50 hover:bg-muted/40 group min-w-0"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground group-hover:text-primary transition-colors">
                        <Github className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Code Repositories</p>
                        <p className="font-heading text-sm font-bold text-foreground truncate">github.com/abdurrahmanshkh</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </a>
                </div>
              </div>
            </div>

            {/* Recruiter / Post a Job Deck */}
            <div className="studio-card mt-8 p-4 sm:p-8 md:p-10 border-primary/30 bg-primary/5 w-full min-w-0 overflow-hidden">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full min-w-0">
                <div className="space-y-2 max-w-xl min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-primary shrink-0" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      Recruitment Indexing
                    </span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-foreground break-words">
                    Looking to List Verified Engineering Roles?
                  </h2>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed break-words">
                    We curate openings directly for active talent. Send role specifications or ATS links directly to our editorial team for priority indexing.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                  <Button
                    asChild
                    size="lg"
                    className="h-11 px-5 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm w-full sm:w-auto whitespace-normal text-center justify-center py-2.5"
                  >
                    <a href="mailto:as31@somaiya.edu?subject=Post a Job on hireAIble" className="justify-center">
                      <Mail className="mr-2 h-4 w-4 shrink-0" />
                      <span>Submit Job Via Email</span>
                    </a>
                  </Button>
                  <Button 
                    asChild 
                    size="lg" 
                    variant="outline" 
                    className="h-11 px-5 font-mono text-xs uppercase tracking-wider border-border bg-card w-full sm:w-auto whitespace-normal text-center justify-center py-2.5"
                  >
                    <a
                      href="https://wa.me/919653332540?text=Hi! I'd like to post a job on hireAIble"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="justify-center"
                    >
                      <MessageSquare className="mr-2 h-4 w-4 text-emerald-600 shrink-0" />
                      <span>WhatsApp Dispatch</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Triage Grid */}
            <div className="mt-12 w-full min-w-0">
              <div className="flex items-center justify-between mb-4 border-b border-border/80 pb-3">
                <span className="font-mono text-xs font-bold text-muted-foreground uppercase">[ INQUIRY CATEGORIES ]</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full min-w-0">
                <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-2 min-w-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="font-heading text-sm font-bold text-foreground">Telemetry & Bugs</h3>
                  </div>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed break-words">
                    Spotted an anomaly in resume parsing or search filtering? Send reproduction details for immediate resolution.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-2 min-w-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="font-heading text-sm font-bold text-foreground">Feature Feedback</h3>
                  </div>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed break-words">
                    Proposals for new matching algorithms, salary intelligence, or portal enhancements are always welcome.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-2 min-w-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <h3 className="font-heading text-sm font-bold text-foreground">Hiring Partnerships</h3>
                  </div>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed break-words">
                    Early-stage startups and engineering departments can partner directly to feature verified opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
