import type React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" })
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta-sans" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "hireAIble — AI-Powered Job Discovery & Career Intelligence",
    template: "%s | hireAIble",
  },
  description:
    "hireAIble is an AI-powered job discovery and career intelligence platform. Upload your resume or query natural-language role descriptions to instantly match verified engineering, design, and product jobs calibrated to your stack, seniority, and monthly compensation.",
  applicationName: "hireAIble",
  generator: "Next.js",
  keywords: [
    "hireaible",
    "hireAIble",
    "hireable",
    "AI job search",
    "AI resume analyzer",
    "ATS resume checker",
    "tech job portal",
    "software engineering jobs",
    "remote tech jobs",
    "monthly salary job portal",
    "curated tech careers",
    "developer hiring platform",
    "AI recruitment",
    "career matching engine",
  ],
  authors: [{ name: "Abdur Rehman Shaikh", url: "https://abdurrahmanshkh.vercel.app/" }],
  creator: "Abdur Rehman Shaikh",
  publisher: "hireAIble",
  category: "employment",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "hireAIble — AI-Powered Job Discovery & Career Intelligence",
    description:
      "Bypass generic job boards. Upload your resume or prompt our AI engine to uncover curated opportunities calibrated to your exact salary, seniority, and stack.",
    url: siteUrl,
    siteName: "hireAIble",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "hireAIble — Smarter job discovery. A brighter career ahead.",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "hireAIble — AI-Powered Job Discovery & Career Intelligence",
    description:
      "Bypass generic job boards. Upload your resume or prompt our AI engine to uncover curated opportunities calibrated to your exact salary, seniority, and stack.",
    site: "@hireaible",
    creator: "@abdurrahmanshkh",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "hireAIble — Smarter job discovery. A brighter career ahead.",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/logo.png", sizes: "any", type: "image/png" },
    ],
    apple: [
      { url: "/logo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: "#1040E0",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "hireAIble",
    alternateName: ["hireaible", "hireAIble Portal", "hireable", "hireAIble Jobs"],
    url: siteUrl,
    description:
      "AI-powered job discovery and career intelligence platform matching verified technical talent with curated opportunities.",
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "hireAIble",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
      sameAs: [
        "https://abdurrahmanshkh.vercel.app/",
        "https://linkedin.com/in/abdurrahmanshkh",
        "https://github.com/abdurrahmanshkh",
      ],
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/jobs?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }

  const jsonLdOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "hireAIble",
    alternateName: "hireaible",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/og-image.jpg`,
    description: "Intelligent job discovery platform with AI resume gap analysis and curated opportunities.",
    sameAs: [
      "https://abdurrahmanshkh.vercel.app/",
      "https://linkedin.com/in/abdurrahmanshkh",
      "https://github.com/abdurrahmanshkh",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-96533-32540",
      contactType: "customer service",
      email: "as31@somaiya.edu",
      availableLanguage: ["English", "Hindi"],
    },
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
