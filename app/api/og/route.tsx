// app/api/og/route.tsx
import { ImageResponse } from "next/og"
// In Next.js 16+, Node.js runtime is the default and recommended for ImageResponse

// Helper to limit text length
function take(v: string | null | undefined, n = 60) {
  if (!v) return ""
  return v.length > n ? v.slice(0, n - 1) + "…" : v
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const title = searchParams.get("title") || "Job Opportunity"
    const company = searchParams.get("company") || ""
    const location = searchParams.get("location") || ""
    const skills = searchParams.get("skills") || ""
    const salary = searchParams.get("salary") || ""
    const logo = searchParams.get("logo") || ""

    // Modern Palette
    const bgDark = "#020617" // Slate 950
    const accent = "#3b82f6" // Blue 500
    const textWhite = "#ffffff"
    const textDim = "#94a3b8" // Slate 400
    
    // Font stack
    const fontStack = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial"

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: bgDark,
            fontFamily: fontStack,
            position: "relative",
            overflow: "hidden", // Clip decorative blobs
          }}
        >
          {/* Decorative Gradient Blob (Top Right) */}
          <div
            style={{
              position: "absolute",
              top: "-200px",
              right: "-100px",
              width: "600px",
              height: "600px",
              background: "radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(2,6,23,0) 70%)",
              display: "flex",
            }}
          />
          {/* Decorative Gradient Blob (Bottom Left) */}
          <div
            style={{
              position: "absolute",
              bottom: "-200px",
              left: "-100px",
              width: "600px",
              height: "600px",
              background: "radial-gradient(circle, rgba(147,51,234,0.2) 0%, rgba(2,6,23,0) 70%)",
              display: "flex",
            }}
          />

          {/* Main Card Container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "1080px", // 90% width
              height: "510px", // ~80% height
              background: "rgba(30, 41, 59, 0.4)", // Glass effect
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "24px",
              padding: "50px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
              justifyContent: "space-between",
            }}
          >
            {/* TOP SECTION: Logo + Company */}
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 20,
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  border: "4px solid rgba(255,255,255,0.1)",
                }}
              >
                {logo ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={logo}
                    alt="Logo"
                    width="100"
                    height="100"
                    style={{ objectFit: "contain", width: "100%", height: "100%" }}
                  />
                ) : (
                  <div style={{ fontSize: 40, fontWeight: 900, color: bgDark }}>
                    {company ? company.charAt(0).toUpperCase() : "H"}
                  </div>
                )}
              </div>

              {/* Company Text Stack */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontSize: 36, fontWeight: 700, color: textWhite, letterSpacing: "-0.5px" }}>
                  {take(company, 30)}
                </div>
                {location && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {/* SVG Location Pin Icon */}
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={textDim} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <div style={{ fontSize: 24, color: textDim }}>{take(location, 40)}</div>
                  </div>
                )}
              </div>
            </div>

            {/* MIDDLE SECTION: Title & Salary */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Giant Title */}
              <div
                style={{
                  fontSize: 72, // Billboard size
                  fontWeight: 800,
                  color: "white",
                  lineHeight: 1.1,
                  letterSpacing: "-1.5px",
                  // Simple text shadow for better readability
                  textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                }}
              >
                {take(title, 60)}
              </div>

              {/* Salary Badge */}
              {salary ? (
                <div
                  style={{
                    display: "flex",
                    alignSelf: "flex-start",
                    background: "rgba(59, 130, 246, 0.15)", // Blue tint
                    border: `1px solid ${accent}`,
                    borderRadius: "12px",
                    padding: "10px 24px",
                    alignItems: "center",
                  }}
                >
                   <div style={{ fontSize: 28, fontWeight: 700, color: "#60a5fa" }}>
                    {salary}
                  </div>
                </div>
              ) : null}
            </div>

            {/* BOTTOM SECTION: Skills + Brand */}
            <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" }}>
              
              {/* Skills Chips */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", maxWidth: "70%" }}>
                {skills ? (
                  skills.split(",").slice(0, 4).map((s, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "8px 20px",
                        borderRadius: "50px",
                        background: "rgba(255,255,255,0.1)",
                        color: "#cbd5e1",
                        fontSize: 20, // Readable size
                        fontWeight: 500,
                        border: "1px solid rgba(255,255,255,0.05)"
                      }}
                    >
                      {s.trim()}
                    </div>
                  ))
                ) : (
                   <div style={{ fontSize: 24, color: textDim }}>View job details and apply now</div>
                )}
              </div>

              {/* Brand Watermark */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                 <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 12, height: 12, borderRadius: "50%", background: accent }} />
                    <div style={{ fontSize: 28, fontWeight: 800, color: "white", letterSpacing: "-1px" }}>hireAIble</div>
                 </div>
                 <div style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>
                   AI-Powered Job Search
                 </div>
              </div>
            </div>

          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  } catch (e) {
    console.error(e)
    return new ImageResponse(
      (
        <div
          style={{
            width: "1200px",
            height: "630px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#020617",
            color: "#fff",
            fontSize: 60,
            fontWeight: 800,
          }}
        >
          hireAIble — Job Opportunity
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  }
}
