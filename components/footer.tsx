"use client"

import Link from "next/link"
import Image from "next/image"
import {
  Briefcase,
  Sparkles,
  Layers,
  Github,
  Linkedin,
  Globe,
  Mail,
  ArrowUpRight,
  ArrowUp,
  ShieldCheck,
} from "lucide-react"
import { ThemeSegmentedToggle } from "@/components/theme-toggle"

export function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <footer className="relative w-full min-w-0 border-t border-border bg-card/60 backdrop-blur-sm overflow-hidden">
      {/* Hairline subtle gradient accent line at the top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      {/* Architectural subtle background texture */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-15" />

      <div className="container relative z-10 mx-auto px-4 py-12 sm:px-6 sm:py-16">
        {/* Main 12-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Platform Mission (5 cols on lg) */}
          <div className="space-y-4 sm:col-span-2 md:col-span-3 lg:col-span-5">
            <Link href="/" className="group inline-flex items-center gap-2.5 focus:outline-none">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card p-1 shadow-2xs transition-colors group-hover:border-primary/50">
                <Image
                  src="/logo.png"
                  alt="hireAIble — AI Job Intelligence"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                    hire<span className="text-primary">AI</span>ble
                  </span>
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
                  <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-muted-foreground">
                    v2.0
                  </span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  Verified Job Intelligence Platform
                </span>
              </div>
            </Link>

            <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Curated tech opportunities with transparent compensation, verified requirements, and AI-powered resume gap analysis built for modern engineers and designers.
            </p>

            {/* Live Operational Status Pill */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-mono text-muted-foreground shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="font-medium text-foreground">AI Engine Operational</span>
                <span className="text-border">|</span>
                <span className="text-[11px] text-muted-foreground">Gemini 3.5</span>
              </div>
            </div>

            {/* Social & Contact Profile Links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com/abdurrahmanshkh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-muted/50 hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/abdurrahmanshkh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-muted/50 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://abdurrahmanshkh.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Creator Portfolio"
                title="Portfolio"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-muted/50 hover:text-foreground"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="mailto:as31@somaiya.edu"
                aria-label="Send Email"
                title="Email Support"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-muted/50 hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Opportunities (2 cols on lg) */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
              <Briefcase className="h-3.5 w-3.5 text-primary" />
              <span>Opportunities</span>
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-muted-foreground">
              <li>
                <Link
                  href="/jobs"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Browse All Roles
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs?remote=true"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Remote Positions
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs?employmentType=Full-time"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Full-Time Roles
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs?employmentType=Contract"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Contract & Freelance
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Post an Opening
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform & Intelligence (2 cols on lg) */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-secondary" />
              <span>Intelligence</span>
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-muted-foreground">
              <li>
                <Link
                  href="/#ai-matcher"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  AI Match Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/#resume-analyzer"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Resume ATS Check
                </Link>
              </li>
              <li>
                <Link
                  href="/updates"
                  className="inline-flex items-center gap-1.5 py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  <span>What&apos;s New</span>
                  <span className="rounded-full border border-primary/20 bg-primary/10 px-1.5 py-0.2 font-mono text-[9px] font-semibold text-primary">
                    v2.0
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/updates"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  System Changelog
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-block py-0.5 transition-colors duration-200 hover:text-foreground"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Architecture & Creator Card (3 cols on lg) */}
          <div className="space-y-3 sm:space-y-4 sm:col-span-2 md:col-span-3 lg:col-span-3">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
              <Layers className="h-3.5 w-3.5 text-sky-500" />
              <span>Architecture</span>
            </div>

            <div className="rounded-xl border border-border bg-card/80 p-4 space-y-3 shadow-2xs">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Engineered & Designed By
                </p>
                <a
                  href="https://abdurrahmanshkh.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                >
                  <span>Abdur Rehman Shaikh</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Software engineer, AI innovator, entrepreneur, and social impact leader building technology that empowers people.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  Next.js 15
                </span>
                <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  TypeScript
                </span>
                <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  Tailwind CSS
                </span>
                <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  Gemini 3.5
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Theme Segmented Toggle & Scroll to Top */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/80 pt-8 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground sm:justify-start">
            <p>© 2026 hireAIble. All rights reserved.</p>
            <span className="hidden text-border sm:inline">·</span>
            <div className="flex items-center gap-1 font-mono text-[11px]">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>WCAG 2.2 AA Calibrated</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Segmented Theme Switcher */}
            <ThemeSegmentedToggle />

            {/* Back to top button */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top of page"
              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-muted/50 hover:text-foreground"
            >
              <span className="hidden sm:inline">Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
