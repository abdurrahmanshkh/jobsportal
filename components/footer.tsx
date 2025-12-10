import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Referly" width={32} height={32} className="h-8 w-8" />
            <div>
              <p className="text-sm font-semibold text-foreground">Referly</p>
              <p className="text-xs text-muted-foreground">Curated job referrals — one link, every opportunity.</p>
            </div>
          </div>

          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <Link href="/jobs" className="hover:text-foreground">
              Jobs
            </Link>
            <Link href="/admin" className="hover:text-foreground">
              Admin
            </Link>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Built by{" "}
            <a
              href="https://abdurrahmanshkh.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Abdur Rehman Shaikh
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
