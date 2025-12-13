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
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-2">
        <p className="text-sm">
          Share hireAIble with your network to help more job seekers discover AI-powered opportunities!
        </p>
        {/* </CHANGE> */}

        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" className="gap-1" asChild>
            <a href={shareHref} target="_blank" rel="noopener noreferrer">
              <Share2 className="h-3 w-3" />
              Share
            </a>
          </Button>

          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={() => setIsVisible(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
