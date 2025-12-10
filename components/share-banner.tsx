"use client"

import { useState } from "react"
import { X, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ShareBanner() {
  const [isVisible, setIsVisible] = useState(true)
  const siteUrl = typeof window !== "undefined" ? window.location.origin : ""

  if (!isVisible) return null

  const shareText = encodeURIComponent("Check out Referly - Curated job referrals from professionals!")
  const shareUrl = encodeURIComponent(siteUrl)

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-2">
        <p className="text-sm">Share Referly with your network to help more job seekers find opportunities!</p>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" className="gap-1" asChild>
            <a href={`https://wa.me/?text=${shareText}%20${shareUrl}`} target="_blank" rel="noopener noreferrer">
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
