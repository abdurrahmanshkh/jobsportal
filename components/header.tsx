"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Sparkles, Mail, Shield, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle, ThemeSegmentedToggle } from "@/components/theme-toggle"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card p-1 shadow-xs transition-colors group-hover:border-primary">
            <Image src="/logo.png" alt="hireAIble — AI Job Intelligence" width={32} height={32} priority className="h-full w-full object-contain" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-xl font-bold tracking-tight text-foreground">
                hire<span className="text-primary">AI</span>ble
              </span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
            </div>
            <span className="hidden text-[11px] font-mono tracking-wide text-muted-foreground uppercase sm:block">
              AI Job Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/jobs"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Search className="h-4 w-4" />
            <span>Browse Jobs</span>
          </Link>
          <Link
            href="/updates"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground group"
          >
            <Sparkles className="h-4 w-4 text-indigo-400 group-hover:scale-110 transition-transform" />
            <span>Updates</span>
            <span className="font-mono text-[9px] px-1.5 py-0.2 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold">
              NEW
            </span>
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            <span>Post a Job</span>
          </Link>
          <Link
            href="/admin"
            className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Link>

          <div className="ml-2 h-4 w-px bg-border" />

          {/* Theme Toggle Button */}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Actions: Theme Toggle + Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-border bg-card"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border bg-card px-4 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-2">
            <Link
              href="/jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Search className="h-4 w-4 text-primary" />
              <span>Browse All Jobs</span>
            </Link>
            <Link
              href="/updates"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span className="flex-1">What&apos;s New & Updates</span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold">
                v2.0
              </span>
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Mail className="h-4 w-4 text-primary" />
              <span>Post a Job / Inquire</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-11 items-center gap-3 rounded-lg px-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Shield className="h-4 w-4 text-muted-foreground" />
              <span>Admin Management</span>
            </Link>

            {/* Mobile Theme Preference */}
            <div className="mt-2 pt-3 pb-1 border-t border-border flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Appearance
              </span>
              <ThemeSegmentedToggle />
            </div>

            <div className="pt-2">
              <Button asChild className="h-11 w-full bg-primary font-medium text-white shadow-xs">
                <Link href="/jobs" onClick={() => setMobileMenuOpen(false)}>
                  Explore Opportunities
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

