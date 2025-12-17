// app/api/og/route.tsx
import { ImageResponse } from "next/og"

export const runtime = "edge"

// Helper to limit length and provide fallback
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

    // Build an accessible contrast-friendly palette
    const backgroundGradient = "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)"
    const soft = "#f8fafc"
    const chipBg = "rgba(255,255,255,0.08)"
    
    // Ensure font family is on one line to prevent string termination errors
    const fontStack = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial"

    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "space-between",
            padding: "48px",
            boxSizing: "border-box",
            background: backgroundGradient,
            color: soft,
            fontFamily: fontStack,
          }}
        >
          {/* LEFT COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18, width: "72%" }}>
            
            {/* Header Row: Logo + Company Info */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* Logo Box */}
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                {logo ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={logo}
                    alt="Logo"
                    width="80"
                    height="80"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: 12,
                    }}
                  />
                ) : (
                  <div style={{ fontSize: 28, fontWeight: 700, color: soft }}>
                    {company ? company.charAt(0).toUpperCase() : "H"}
                  </div>
                )}
              </div>

              {/* Company Text Stack */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: soft }}>{take(company, 40)}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.85)" }}>{take(location, 60)}</div>
              </div>
            </div>

            {/* Job Title */}
            <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.05, color: "white" }}>
              {take(title, 80)}
            </div>

            {/* ERROR FIX 1: Added display: flex here */}
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", fontSize: 18, color: "rgba(255,255,255,0.9)" }}>
              {salary ? <strong style={{ marginRight: 8 }}>{salary} · </strong> : null}
              <span>{skills ? take(skills, 140) : "Apply now — view full job details"}</span>
            </div>

            {/* Skill Chips */}
            {skills ? (
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
                {skills.split(",").slice(0, 6).map((s, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "8px 12px",
                      borderRadius: 999,
                      background: chipBg,
                      color: soft,
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {s.trim()}
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {/* RIGHT COLUMN */}
          <div
            style={{
              width: "28%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            {/* ERROR FIX 2: Added display: flex and flexDirection: column here */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", fontWeight: 700 }}>hireAIble</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>
                AI-powered job discovery
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Open roles • SEO-ready job pages</div>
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
    // Fallback: return a very simple static image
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
            background: "linear-gradient(90deg, #111827, #2563eb)",
            color: "#fff",
            fontSize: 36,
            fontFamily: "sans-serif",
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
