"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Sparkles, Cpu, Palette, Smartphone, Share2, ArrowRight, CheckCircle2 } from "lucide-react"
import { CURRENT_RELEASE_VERSION, RELEASES } from "@/lib/updates-data"

const STORAGE_KEY = "hireaible_last_seen_version"

export function triggerWhatsNewModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-whats-new"))
  }
}

export function WhatsNewModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  const latestRelease = RELEASES[0]

  useEffect(() => {
    setMounted(true)

    // Check if user has already seen this version
    const lastSeen = localStorage.getItem(STORAGE_KEY)
    if (lastSeen !== CURRENT_RELEASE_VERSION) {
      // Gentle delay so initial hero render is smooth and non-jarring
      const timer = setTimeout(() => {
        setIsOpen(true)
      }, 1200)
      return () => clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener("open-whats-new", handleOpen)
    return () => window.removeEventListener("open-whats-new", handleOpen)
  }, [])

  const handleDismiss = () => {
    setIsOpen(false)
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, CURRENT_RELEASE_VERSION)
    }
  }

  if (!mounted) return null

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open) handleDismiss()
      else setIsOpen(true)
    }}>
      <DialogContent 
        className="w-[calc(100vw-2rem)] sm:max-w-2xl max-h-[90dvh] flex flex-col p-0 overflow-hidden border-border bg-card/95 backdrop-blur-xl shadow-2xl"
        showCloseButton={true}
      >
        {/* Ambient Top Glow */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-indigo-500 to-emerald-500" />

        {/* Modal Header */}
        <div className="p-5 sm:p-6 pb-3 border-b border-border/60 bg-muted/20">
          <DialogHeader className="text-left gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] sm:text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {latestRelease.version} // MAJOR UPDATE
              </span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase hidden xs:inline">
                {latestRelease.date}
              </span>
            </div>

            <DialogTitle className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-400 shrink-0" />
              <span>What&apos;s New in hireAIble</span>
            </DialogTitle>

            <DialogDescription className="font-sans text-xs sm:text-sm text-muted-foreground">
              {latestRelease.tagline}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-left">
          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {latestRelease.metrics.map((metric, idx) => (
              <div key={idx} className="rounded-lg border border-border/70 bg-background/60 p-2 text-center">
                <span className="font-mono text-[10px] text-muted-foreground uppercase block truncate">
                  {metric.label}
                </span>
                <span className="font-heading text-xs sm:text-sm font-bold text-foreground block truncate">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* Highlights Bento Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {/* Card 1: AI Upgrade */}
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="h-8 w-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    Gemini 3.5 Flash
                  </span>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground">
                  FAANG-Caliber AI Engine
                </h4>
                <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">
                  Deep role-adaptive diagnostics across 17+ domain disciplines with strict JSON output schemas.
                </p>
              </div>
              <ul className="mt-3 space-y-1 text-[11px] font-sans text-foreground/80">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-indigo-400 shrink-0" />
                  <span>17+ specialized industry rubrics</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-indigo-400 shrink-0" />
                  <span>Actionable missing keywords analysis</span>
                </li>
              </ul>
            </div>

            {/* Card 2: UI Redesign & Dark Mode */}
            <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                    <Palette className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    Dark Mode & Studio
                  </span>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground">
                  Studio UI & Full Dark Mode
                </h4>
                <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">
                  Deep obsidian dark theme with 1-click Sun/Moon toggle, geometric typography, and calibrated contrast.
                </p>
              </div>
              <ul className="mt-3 space-y-1 text-[11px] font-sans text-foreground/80">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-sky-400 shrink-0" />
                  <span>1-click Dark/Light/System theme toggle</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-sky-400 shrink-0" />
                  <span>Full WCAG 2.2 AA accessibility</span>
                </li>
              </ul>
            </div>

            {/* Card 3: Mobile Ergonomics */}
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Smartphone className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    100% Responsive
                  </span>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground">
                  Mobile-First Ergonomics
                </h4>
                <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">
                  Zero horizontal clipping down to 320px screens with symmetrical 2x2 metadata ribbon.
                </p>
              </div>
              <ul className="mt-3 space-y-1 text-[11px] font-sans text-foreground/80">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
                  <span>Smart &apos;K&apos; salary notation (₹33.3K)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
                  <span>Touch targets optimized for mobile</span>
                </li>
              </ul>
            </div>

            {/* Card 4: Brand & Social */}
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <Share2 className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Rich Sharing
                  </span>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground">
                  Branding & Dynamic Cards
                </h4>
                <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">
                  Verified hireAIble logo & custom 1200x630 dynamic OpenGraph previews on social networks.
                </p>
              </div>
              <ul className="mt-3 space-y-1 text-[11px] font-sans text-foreground/80">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-amber-400 shrink-0" />
                  <span>High-visibility WhatsApp & LinkedIn cards</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-amber-400 shrink-0" />
                  <span>1-click share throughout the portal</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-border/80 bg-background/80 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="font-mono text-xs text-muted-foreground hover:text-foreground justify-center"
            onClick={handleDismiss}
          >
            <Link href="/updates" className="gap-1.5">
              <span>Read Full Release Notes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>

          <Button
            size="default"
            onClick={handleDismiss}
            className="bg-primary text-white hover:bg-primary/95 font-medium shadow-xs"
          >
            Explore Live Jobs
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
