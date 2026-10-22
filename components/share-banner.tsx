"use client"

import { useEffect, useState } from "react"
import { X, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ShareBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const [shareHref, setShareHref] = useState<string | null>(null)

  useEffect(() => {
    const text = "Check out hireAIble - AI-powered job discovery that makes you more hireable!"
    // </CHANGE>
    const siteUrl = window.location.origin

    const encodedText = encodeURIComponent(text)
    const encodedUrl = encodeURIComponent(siteUrl)

    setShareHref(`https://wa.me/?text=${encodedText}%20${encodedUrl}`)
  }, [])

  if (!isVisible || !shareHref) return null

  return (
    <div className="border-b border-border bg-foreground text-background py-2 text-xs">
      <div className="container mx-auto flex items-center justify-between gap-2 px-3 sm:px-6 min-w-0">
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <span className="rounded bg-secondary px-1.5 py-0.5 text-[9px] sm:text-[10px] font-mono font-semibold text-white uppercase tracking-wider shrink-0">
            NOTICE
          </span>
          <p className="hidden text-xs text-background/90 sm:inline truncate">
            Share hireAIble with your network to help more talent connect with verified opportunities.
          </p>
          <p className="text-[11px] text-background/90 sm:hidden truncate">
            Share hireAIble with your network!
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Button size="sm" variant="secondary" className="h-6 sm:h-7 px-2.5 text-[11px] sm:text-xs bg-background text-foreground hover:bg-background/90" asChild>
            <a href={shareHref} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-3 w-3 mr-1" />
              Share
            </a>
          </Button>

          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6 text-background/70 hover:bg-background/10 hover:text-background"
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss banner"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

