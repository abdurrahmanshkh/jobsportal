import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "hireAIble — AI-Powered Job Discovery",
    short_name: "hireAIble",
    description:
      "Intelligent job discovery & ATS career matchmaking platform calibrated to your skills, seniority, and monthly compensation.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBFBF9",
    theme_color: "#1040E0",
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  }
}
