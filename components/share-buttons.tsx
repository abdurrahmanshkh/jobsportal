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
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        className="gap-2 bg-green-500/10 text-green-600 hover:bg-green-500/20"
        asChild
      >
        <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </Button>

      <Button variant="outline" size="sm" className="gap-2 bg-blue-400/10 text-blue-500 hover:bg-blue-400/20" asChild>
        <a href={shareLinks.telegram} target="_blank" rel="noopener noreferrer">
          <Send className="h-4 w-4" />
          Telegram
        </a>
      </Button>

      <Button variant="outline" size="sm" className="gap-2 bg-sky-400/10 text-sky-500 hover:bg-sky-400/20" asChild>
        <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer">
          <Twitter className="h-4 w-4" />
          Twitter
        </a>
      </Button>

      <Button variant="outline" size="sm" className="gap-2 bg-blue-600/10 text-blue-600 hover:bg-blue-600/20" asChild>
        <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer">
          <Facebook className="h-4 w-4" />
          Facebook
        </a>
      </Button>

      <Button variant="outline" size="sm" className="gap-2 bg-blue-700/10 text-blue-700 hover:bg-blue-700/20" asChild>
        <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer">
          <Linkedin className="h-4 w-4" />
          LinkedIn
        </a>
      </Button>

      <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
        <a href={shareLinks.email}>
          <Mail className="h-4 w-4" />
          Email
        </a>
      </Button>

      <Button variant="outline" size="sm" className="gap-2 bg-transparent" onClick={copyToClipboard}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? "Copied!" : "Copy Link"}
      </Button>
    </div>
  )
}
