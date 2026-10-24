import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 backdrop-blur-xs w-full min-w-0">
      <div className="container mx-auto px-4 py-10 sm:px-6 w-full min-w-0">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand & Subtext */}
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background p-0.5">
              <Image src="/logo.png" alt="hireAIble — AI Job Intelligence" width={24} height={24} className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-sm font-bold tracking-tight text-foreground">
                  hire<span className="text-primary">AI</span>ble
                </span>
                <span className="inline-block h-1 w-1 rounded-full bg-secondary" />
              </div>
              <p className="text-xs font-mono text-muted-foreground">
                Verified Job Intelligence Platform
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link href="/jobs" className="transition-colors hover:text-foreground">
              Browse Roles
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground">
              Post a Job
            </Link>
            <Link href="/updates" className="transition-colors hover:text-foreground">
              Changelog & Updates
            </Link>
            <Link href="/admin" className="transition-colors hover:text-foreground">
              Admin Portal
            </Link>
          </div>

          {/* Status & Credits */}
          <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground md:items-end">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>AI Engine Operational</span>
              </div>
              <div className="h-3 w-px bg-border" />
              <ThemeToggle className="h-7 w-7" />
            </div>
            <p>
              Crafted by{" "}
              <a
                href="https://abdurrahmanshkh.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground transition-colors hover:text-primary hover:underline"
              >
                Abdur Rehman Shaikh
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

