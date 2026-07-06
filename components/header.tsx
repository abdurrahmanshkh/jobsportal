import Link from "next/link"
import Image from "next/image"
import { Search, Sparkles, Mail } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-[0_4px_12px_rgba(15,23,42,0.04)]">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 hover:scale-[1.02] transition-transform">
          <Image src="/logo.svg" alt="hireAIble" width={40} height={40} className="h-10 w-10" />
          <div className="flex flex-col">
            <span className="font-heading text-xl font-bold text-foreground">
              hire<span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI</span>
              ble
            </span>
            <span className="hidden text-xs text-muted-foreground sm:flex sm:items-center sm:gap-1">
              <Sparkles className="h-3 w-3" />
              AI-first job search
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/jobs"
            className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:scale-[1.02] transition-transform"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Browse Jobs</span>
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground hover:scale-[1.02] transition-transform"
          >
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Contact</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
