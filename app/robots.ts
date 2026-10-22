import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hireaible.vercel.app"

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/jobs", "/jobs/*", "/contact", "/api/og"],
        disallow: ["/admin", "/admin/*", "/api/*"],
      },
      {
        userAgent: "Googlebot",
        allow: ["/", "/jobs", "/jobs/*", "/contact", "/api/og"],
        disallow: ["/admin", "/admin/*", "/api/*"],
      },
      {
        userAgent: "Bingbot",
        allow: ["/", "/jobs", "/jobs/*", "/contact", "/api/og"],
        disallow: ["/admin", "/admin/*", "/api/*"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
