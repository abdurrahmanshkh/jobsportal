"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Facebook, Twitter, Linkedin, Mail, Copy, Check, MessageCircle, Send } from "lucide-react"

interface ShareButtonsProps {
  url: string
  title: string
  description: string
}

export function ShareButtons({ url, title, description }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const encodedDescription = encodeURIComponent(description)

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${encodedUrl}`,
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success("Link copied to clipboard!")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Failed to copy link")
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      <Button
        variant="outline"
        size="sm"
        className="h-8 gap-1.5 font-mono text-xs border-border bg-card text-foreground hover:bg-muted"
        asChild
      >
        <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
          WhatsApp
        </a>
      </Button>

      <Button 
        variant="outline" 
        size="sm" 
        className="h-8 gap-1.5 font-mono text-xs border-border bg-card text-foreground hover:bg-muted" 
        asChild
      >
        <a href={shareLinks.telegram} target="_blank" rel="noopener noreferrer">
          <Send className="h-3.5 w-3.5 text-sky-500" />
          Telegram
        </a>
      </Button>

      <Button 
        variant="outline" 
        size="sm" 
        className="h-8 gap-1.5 font-mono text-xs border-border bg-card text-foreground hover:bg-muted" 
        asChild
      >
        <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer">
          <Twitter className="h-3.5 w-3.5 text-foreground" />
          X / Tweet
        </a>
      </Button>

      <Button 
        variant="outline" 
        size="sm" 
        className="h-8 gap-1.5 font-mono text-xs border-border bg-card text-foreground hover:bg-muted" 
        asChild
      >
        <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer">
          <Linkedin className="h-3.5 w-3.5 text-blue-600" />
          LinkedIn
        </a>
      </Button>

      <Button 
        variant="outline" 
        size="sm" 
        className="h-8 gap-1.5 font-mono text-xs border-border bg-card text-foreground hover:bg-muted" 
        asChild
      >
        <a href={shareLinks.email}>
          <Mail className="h-3.5 w-3.5 text-muted-foreground" />
          Email
        </a>
      </Button>

      <Button 
        variant="outline" 
        size="sm" 
        className="h-8 gap-1.5 font-mono text-xs border-border bg-card text-foreground hover:bg-muted" 
        onClick={copyToClipboard}
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
        {copied ? "Copied" : "Copy URL"}
      </Button>
    </div>

  )
}
