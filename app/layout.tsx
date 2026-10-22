import type React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta-sans" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

export const metadata: Metadata = {
  title: "hireAIble — AI-powered job discovery that makes you hireAIble",
  description:
    "AI-first job search platform that makes you more hireable. Upload your resume for AI-powered job matching, career recommendations, and personalized job discovery.",
  generator: "Next.js",
  keywords: [
    "jobs",
    "AI job search",
    "resume analyzer",
    "careers",
    "job board",
    "hiring",
    "AI recruitment",
    "job matching",
    "career recommendations",
  ],
  authors: [{ name: "Abdur Rehman Shaikh", url: "https://abdurrahmanshkh.vercel.app/" }],
  openGraph: {
    title: "hireAIble — AI-powered job discovery that makes you hireAIble",
    description: "AI-first job search platform with intelligent job matching and career recommendations.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "hireAIble — AI-powered job discovery that makes you hireAIble",
    description: "AI-first job search platform with intelligent job matching and career recommendations.",
  },
  icons: {
    icon: "/logo.svg",
  },
}

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Toaster position="top-right" richColors />
        <Analytics />
      </body>
    </html>
  )
}
