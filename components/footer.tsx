import Link from "next/link"
import Image from "next/image"
import { Sparkles } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-gradient-to-br from-muted/30 via-muted/20 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="hireAIble" width={32} height={32} className="h-8 w-8" />
            <div>
              <p className="font-heading text-sm font-semibold text-foreground">
                hire
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI</span>
                ble
              </p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Sparkles className="h-3 w-3" />
                AI-powered job discovery that makes you hireAIble
              </p>
            </div>
          </div>

          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground hover:scale-[1.02] transition-transform">
              Home
            </Link>
            <Link href="/jobs" className="transition-colors hover:text-foreground hover:scale-[1.02] transition-transform">
              Jobs
            </Link>
            <Link href="/contact" className="transition-colors hover:text-foreground hover:scale-[1.02] transition-transform">
              Contact
            </Link>
          </div>

          <p className="text-center text-sm text-muted-foregroundhover:scale-[1.02] transition-transform">
            Built by{" "}
            <a
              href="https://abdurrahmanshkh.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary transition-colors hover:underline"
            >
              Abdur Rehman Shaikh
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
