"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Cpu,
  Palette,
  Smartphone,
  Share2,
  Shield,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { RELEASES, CATEGORY_LABELS, type UpdateFeature } from "@/lib/updates-data"

const CATEGORY_ICONS: Record<UpdateFeature["category"], React.ElementType> = {
  ai: Cpu,
  ui: Palette,
  mobile: Smartphone,
  brand: Share2,
  admin: Shield,
}

export function UpdatesClientView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [copied, setCopied] = useState(false)
  const [expandedArchive, setExpandedArchive] = useState<Record<string, boolean>>({})

  const currentRelease = RELEASES[0]
  const archiveReleases = RELEASES.slice(1)

  const filteredFeatures = selectedCategory === "all"
    ? currentRelease.features
    : currentRelease.features.filter((f) => f.category === selectedCategory)

  const handleCopyLink = () => {
    if (typeof window === "undefined") return
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    toast.success("Link copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  const getShareLinks = () => {
    if (typeof window === "undefined") return { whatsapp: "#", twitter: "#", linkedin: "#" }
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(
      "Check out the latest updates in hireAIble — Gemini 3.5 Flash upgrade, architectural UI redesign, and 100% mobile responsiveness!"
    )
    return {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    }
  }

  const shareLinks = getShareLinks()

  const toggleArchive = (version: string) => {
    setExpandedArchive((prev) => ({ ...prev, [version]: !prev[version] }))
  }

  return (
    <div className="w-full min-w-0 space-y-12">
      {/* 1-Click Social Sharing & Action Bar */}
      <div className="studio-card p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
            <Share2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold text-foreground">
              Share This Release
            </h3>
            <p className="font-mono text-xs text-muted-foreground">
              Spread the word about hireAIble&apos;s new features
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="h-9 px-3 font-mono text-xs border-border bg-card hover:bg-muted"
          >
            {copied ? <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Copy Link"}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="h-9 px-3 font-mono text-xs border-border bg-card hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer">
              <span>WhatsApp</span>
            </a>
          </Button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="h-9 px-3 font-mono text-xs border-border bg-card hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400"
          >
            <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer">
              <span>Twitter / X</span>
            </a>
          </Button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="h-9 px-3 font-mono text-xs border-border bg-card hover:border-primary/50 hover:text-primary"
          >
            <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {currentRelease.metrics.map((metric, i) => (
          <div key={i} className="studio-card p-4 text-center">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground block truncate">
              {metric.label}
            </span>
            <p className="font-heading text-lg sm:text-xl font-extrabold text-foreground mt-1 truncate">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Category Filter Tabs */}
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-border/80 pb-4">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-400" />
              <span>{currentRelease.version} Feature Breakdown</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground mt-0.5">
              Filter by engineering discipline or view all improvements
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
              className={`h-8 font-mono text-xs uppercase tracking-wider ${
                selectedCategory === "all" ? "bg-primary text-white" : "border-border bg-card"
              }`}
            >
              All ({currentRelease.features.length})
            </Button>
            {Object.entries(CATEGORY_LABELS).map(([catKey, catInfo]) => {
              const count = currentRelease.features.filter((f) => f.category === catKey).length
              if (count === 0) return null
              const isSelected = selectedCategory === catKey
              return (
                <Button
                  key={catKey}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(catKey)}
                  className={`h-8 font-mono text-xs uppercase tracking-wider ${
                    isSelected ? "bg-primary text-white" : "border-border bg-card"
                  }`}
                >
                  {catInfo.name} ({count})
                </Button>
              )
            })}
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredFeatures.map((feature) => {
            const Icon = CATEGORY_ICONS[feature.category]
            const categoryMeta = CATEGORY_LABELS[feature.category]

            return (
              <div
                key={feature.id}
                className="studio-card p-5 sm:p-6 flex flex-col justify-between hover:border-primary/40 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="h-9 w-9 rounded-lg bg-card border border-border flex items-center justify-center text-primary shrink-0">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <Badge
                        variant="outline"
                        className={`font-mono text-[10px] uppercase tracking-wider ${categoryMeta.color}`}
                      >
                        {categoryMeta.name}
                      </Badge>
                    </div>

                    <Badge
                      variant="outline"
                      className="font-mono text-[10px] uppercase tracking-wider border-border bg-muted/40 text-muted-foreground"
                    >
                      {feature.badge}
                    </Badge>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {feature.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/60">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-2">
                    Key Highlights
                  </span>
                  <ul className="space-y-2">
                    {feature.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs font-sans text-foreground/90">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Release Archive Timeline */}
      {archiveReleases.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-border/80">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-xl font-bold tracking-tight text-foreground">
                Release Archive
              </h2>
              <p className="font-sans text-xs text-muted-foreground">
                Historical changelog and platform progression
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {archiveReleases.length} Previous Releases
            </span>
          </div>

          <div className="space-y-3">
            {archiveReleases.map((release) => {
              const isExpanded = !!expandedArchive[release.version]

              return (
                <div key={release.version} className="studio-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleArchive(release.version)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-muted/30 transition-colors focus:outline-none"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded border border-border bg-muted text-foreground">
                        {release.version}
                      </span>
                      <span className="font-heading text-sm sm:text-base font-bold text-foreground">
                        {release.title}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {release.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-muted-foreground hidden sm:inline">
                        {isExpanded ? "Collapse" : "Expand"}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="p-4 sm:p-5 pt-0 border-t border-border/50 bg-muted/10 space-y-4">
                      <p className="font-sans text-xs sm:text-sm text-muted-foreground mt-3">
                        {release.tagline}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {release.features.map((feature) => (
                          <div key={feature.id} className="rounded-lg border border-border/80 bg-background/80 p-3.5">
                            <h4 className="font-heading text-xs font-bold text-foreground">
                              {feature.title}
                            </h4>
                            <p className="font-sans text-xs text-muted-foreground mt-1">
                              {feature.description}
                            </p>
                            <ul className="mt-2 space-y-1">
                              {feature.highlights.map((h, i) => (
                                <li key={i} className="flex items-center gap-1.5 text-[11px] text-foreground/80">
                                  <span className="h-1 w-1 rounded-full bg-primary" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Call to Action Footer Card */}
      <div className="studio-card p-6 sm:p-8 bg-gradient-to-br from-card via-card to-primary/5 border-primary/20 text-center flex flex-col items-center justify-center">
        <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold">
          [ EXPERIENCE THE UPGRADES ]
        </span>
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mt-2">
          Ready to experience hireAIble?
        </h3>
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mt-2 leading-relaxed">
          Upload your resume for deep ATS diagnostic auditing powered by Gemini 3.5 Flash or browse hundreds of verified tech opportunities.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Button asChild size="lg" className="h-11 px-6 bg-primary text-white hover:bg-primary/95 font-medium shadow-xs w-full sm:w-auto">
            <Link href="/" className="gap-2">
              <span>Try AI Resume Analyzer</span>
              <Sparkles className="h-4 w-4" />
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="h-11 px-6 border-border bg-card font-medium w-full sm:w-auto">
            <Link href="/jobs" className="gap-2">
              <span>Browse Verified Jobs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
