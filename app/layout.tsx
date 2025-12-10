import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Referly — Curated Job Referrals",
  description:
    "Curated job referrals — one link, every opportunity. Find hand-picked job opportunities shared by professionals.",
  generator: "Next.js",
  keywords: ["jobs", "referrals", "careers", "job board", "hiring"],
  authors: [{ name: "Abdur Rehman Shaikh", url: "https://abdurrahmanshkh.vercel.app/" }],
  openGraph: {
    title: "Referly — Curated Job Referrals",
    description: "Curated job referrals — one link, every opportunity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Referly — Curated Job Referrals",
    description: "Curated job referrals — one link, every opportunity.",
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
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster position="top-right" richColors />
        <Analytics />
      </body>
    </html>
  )
}
