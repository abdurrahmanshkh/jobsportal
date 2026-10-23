import { ImageResponse } from "next/og"
import fs from "fs"
import path from "path"

export const runtime = "nodejs"

function take(v: string | null | undefined, n = 70) {
  if (!v) return ""
  return v.length > n ? v.slice(0, n - 1) + "…" : v
}

// Load official logo as base64 for zero-latency, 100% reliable SVG/PNG inclusion
let logoBase64 = ""
try {
  const logoPath = path.join(process.cwd(), "public", "logo.png")
  if (fs.existsSync(logoPath)) {
    const logoBuffer = fs.readFileSync(logoPath)
    logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`
  }
} catch {
  // fallback if file read fails
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const title = searchParams.get("title") || "Verified Technical Opportunity"
    const company = searchParams.get("company") || "Hiring Company"
    const location = searchParams.get("location") || "Remote / Hybrid"
    const skills = searchParams.get("skills") || ""
    const salary = searchParams.get("salary") || ""
    const remote = searchParams.get("remote") === "true"
    const type = searchParams.get("type") || "Full-time"

    const companyInitial = company ? company.trim().charAt(0).toUpperCase() : "H"

    // High-visibility dynamic title sizing
    const titleLen = title.length
    const titleFontSize = titleLen > 50 ? 50 : titleLen > 28 ? 60 : 70
    const titleLineHeight = titleLen > 50 ? 1.18 : 1.14

    // Parse top 3-4 skills
    const skillList = skills
      ? skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 4)
      : []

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
            backgroundColor: "#08090B",
            position: "relative",
            overflow: "hidden",
            padding: "36px 44px",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          {/* Atmospheric Ambient Lighting Gradients */}
          <div
            style={{
              position: "absolute",
              top: "-160px",
              left: "-120px",
              width: "750px",
              height: "750px",
              background: "radial-gradient(circle, rgba(16, 64, 224, 0.40) 0%, rgba(8, 9, 11, 0) 70%)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-160px",
              right: "-120px",
              width: "680px",
              height: "680px",
              background: "radial-gradient(circle, rgba(255, 72, 0, 0.22) 0%, rgba(8, 9, 11, 0) 70%)",
              display: "flex",
            }}
          />

          {/* Master Architectural Framing Box */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(16, 18, 22, 0.92)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: "24px",
              padding: "38px 46px",
              boxShadow: "0 30px 80px rgba(0, 0, 0, 0.8)",
              position: "relative",
            }}
          >
            {/* Top Navigation & Status Bar */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(255, 255, 255, 0.10)",
                paddingBottom: "22px",
              }}
            >
              {/* Brand Identity Lockup */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                {logoBase64 ? (
                  <img
                    src={logoBase64}
                    alt="hireAIble"
                    width="44"
                    height="44"
                    style={{
                      borderRadius: "10px",
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      background: "#1040E0",
                      color: "#FFFFFF",
                      fontSize: "22px",
                      fontWeight: 900,
                    }}
                  >
                    h
                  </div>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "30px", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.5px" }}>
                    hire<span style={{ color: "#3B82F6" }}>AI</span>ble
                  </span>
                  <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#FF4800" }} />
                </div>

                <div
                  style={{
                    display: "flex",
                    marginLeft: "8px",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "rgba(255, 255, 255, 0.6)",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    AI JOB INTELLIGENCE
                  </span>
                </div>
              </div>

              {/* Status Tags */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "rgba(16, 185, 129, 0.14)",
                    border: "1px solid rgba(16, 185, 129, 0.35)",
                    borderRadius: "20px",
                    padding: "7px 16px",
                  }}
                >
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10B981" }} />
                  <span style={{ fontSize: "13px", fontWeight: 800, color: "#34D399", letterSpacing: "1px" }}>
                    ACTIVE OPENING
                  </span>
                </div>

                {remote && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "rgba(59, 130, 246, 0.14)",
                      border: "1px solid rgba(59, 130, 246, 0.35)",
                      borderRadius: "20px",
                      padding: "7px 14px",
                    }}
                  >
                    <span style={{ fontSize: "13px", fontWeight: 800, color: "#60A5FA", letterSpacing: "1px" }}>
                      REMOTE
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Middle Section: Company + Role Title + Key Metrics */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", margin: "16px 0" }}>
              {/* Company & Meta Banner */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "52px",
                    height: "52px",
                    borderRadius: "12px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.20)",
                    fontSize: "26px",
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {companyInitial}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "24px", fontWeight: 800, color: "#F4F4F6", letterSpacing: "0.2px" }}>
                    {take(company, 42)}
                  </span>

                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    {/* Location Badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span style={{ fontSize: "16px", fontWeight: 600, color: "rgba(255, 255, 255, 0.75)" }}>
                        {take(location, 28)}
                      </span>
                    </div>

                    <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>•</span>

                    {/* Agreement Badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5">
                        <rect width="20" height="14" x="2" y="7" rx="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                      <span style={{ fontSize: "16px", fontWeight: 600, color: "rgba(255, 255, 255, 0.75)" }}>
                        {type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bold High-Impact Job Title */}
              <div
                style={{
                  fontSize: `${titleFontSize}px`,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: titleLineHeight,
                  letterSpacing: "-1.5px",
                  display: "flex",
                  maxWidth: "1020px",
                }}
              >
                {take(title, 75)}
              </div>

              {/* Tech Stack Chips (if available) */}
              {skillList.length > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginTop: "2px" }}>
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "rgba(255, 255, 255, 0.45)",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      marginRight: "4px",
                    }}
                  >
                    STACK:
                  </span>
                  {skillList.map((skill, index) => (
                    <div
                      key={index}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "8px",
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.14)",
                        color: "#E5E2D9",
                        fontSize: "15px",
                        fontWeight: 700,
                        letterSpacing: "0.2px",
                      }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Bar: Monthly Compensation Pill + Official Portal CTA */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid rgba(255, 255, 255, 0.10)",
                paddingTop: "20px",
              }}
            >
              {/* High-Visibility Monthly Pay Pill */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: "linear-gradient(135deg, #1040E0 0%, #1D4ED8 100%)",
                    borderRadius: "12px",
                    padding: "10px 22px",
                    boxShadow: "0 6px 20px rgba(16, 64, 224, 0.45)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 800,
                      color: "rgba(255, 255, 255, 0.75)",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                    }}
                  >
                    MONTHLY PAY
                  </span>
                  <span
                    style={{
                      fontSize: "26px",
                      fontWeight: 900,
                      color: "#FFFFFF",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {salary || "Competitive"}
                  </span>
                </div>
              </div>

              {/* Portal CTA */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "3px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "20px", fontWeight: 800, color: "#60A5FA", letterSpacing: "0.5px" }}>
                    hireaible.vercel.app
                  </span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2.5">
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </div>
                <span style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.45)", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Direct Verification & Application
                </span>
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
    console.error("OG generation error:", e)
    return new ImageResponse(
      (
        <div
          style={{
            width: "1200px",
            height: "630px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#08090B",
            color: "#ffffff",
            fontSize: "48px",
            fontWeight: 800,
          }}
        >
          <div>hireAIble — Verified Technical Opportunities</div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    )
  }
}
