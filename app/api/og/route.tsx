import { ImageResponse } from "next/og"

function take(v: string | null | undefined, n = 60) {
  if (!v) return ""
  return v.length > n ? v.slice(0, n - 1) + "…" : v
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const title = searchParams.get("title") || "Verified Technical Opportunity"
    const company = searchParams.get("company") || "Tech Organization"
    const location = searchParams.get("location") || "Remote / Hybrid"
    const skills = searchParams.get("skills") || ""
    const salary = searchParams.get("salary") || ""
    const remote = searchParams.get("remote") === "true"
    const type = searchParams.get("type") || "Full-time"

    const companyInitial = company ? company.charAt(0).toUpperCase() : "H"

    // Responsive title sizing
    const titleFontSize = title.length > 40 ? 50 : title.length > 25 ? 58 : 66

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
            backgroundColor: "#0B0C0E",
            position: "relative",
            overflow: "hidden",
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          {/* Subtle Ambient Radial Lighting */}
          <div
            style={{
              position: "absolute",
              top: "-150px",
              left: "-100px",
              width: "700px",
              height: "700px",
              background: "radial-gradient(circle, rgba(16, 64, 224, 0.35) 0%, rgba(11, 12, 14, 0) 70%)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-150px",
              right: "-100px",
              width: "600px",
              height: "600px",
              background: "radial-gradient(circle, rgba(255, 72, 0, 0.22) 0%, rgba(11, 12, 14, 0) 70%)",
              display: "flex",
            }}
          />

          {/* Architectural Framing Card */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "1120px",
              height: "550px",
              backgroundColor: "rgba(19, 21, 25, 0.94)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: "24px",
              padding: "44px 50px",
              boxShadow: "0 25px 60px rgba(0, 0, 0, 0.7)",
              justifyContent: "space-between",
            }}
          >
            {/* Top Bar: Brand + Telemetry Badge */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                paddingBottom: "22px",
              }}
            >
              {/* Brand Lockup */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: "rgba(16, 64, 224, 0.2)",
                    border: "1px solid rgba(16, 64, 224, 0.4)",
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2.5">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "28px", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.5px" }}>
                    hire<span style={{ color: "#3B82F6" }}>AI</span>ble
                  </span>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF4800" }} />
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "rgba(255, 255, 255, 0.5)",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    marginLeft: "8px",
                  }}
                >
                  [ AI Job Intelligence ]
                </span>
              </div>

              {/* Status Indicator */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(16, 185, 129, 0.12)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  borderRadius: "20px",
                  padding: "6px 16px",
                }}
              >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10B981" }} />
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#10B981", letterSpacing: "1px" }}>
                  VERIFIED OPENING
                </span>
              </div>
            </div>

            {/* Middle Section: Company + Role Title */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "10px" }}>
              {/* Company Info Row */}
              <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                {/* Monogram Box */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "56px",
                    height: "56px",
                    borderRadius: "12px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1.5px solid rgba(255, 255, 255, 0.18)",
                    fontSize: "26px",
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  {companyInitial}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div style={{ fontSize: "24px", fontWeight: 700, color: "#E5E2D9", letterSpacing: "0.5px" }}>
                    {take(company, 35)}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontSize: "16px", color: "rgba(255, 255, 255, 0.65)" }}>
                      📍 {take(location, 30)}
                    </span>
                    <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>•</span>
                    <span style={{ fontSize: "16px", color: "rgba(255, 255, 255, 0.65)" }}>
                      💼 {type}
                    </span>
                    {remote && (
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#34D399",
                          background: "rgba(16, 185, 129, 0.15)",
                          border: "1px solid rgba(52, 211, 153, 0.3)",
                          borderRadius: "6px",
                          padding: "2px 8px",
                          marginLeft: "4px",
                        }}
                      >
                        REMOTE
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Large High-Contrast Title */}
              <div
                style={{
                  fontSize: `${titleFontSize}px`,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.15,
                  letterSpacing: "-1px",
                  display: "flex",
                }}
              >
                {take(title, 65)}
              </div>
            </div>

            {/* Bottom Bar: Salary Badge, Skills, and Direct URL */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-end",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                paddingTop: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", maxWidth: "75%" }}>
                {salary ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "#1040E0",
                      borderRadius: "10px",
                      padding: "10px 22px",
                      boxShadow: "0 4px 14px rgba(16, 64, 224, 0.4)",
                    }}
                  >
                    <span style={{ fontSize: "24px", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.2px" }}>
                      {salary}
                    </span>
                  </div>
                ) : null}

                {/* Skills tags */}
                {skills
                  ? skills
                      .split(",")
                      .slice(0, 4)
                      .map((s, i) => (
                        <div
                          key={i}
                          style={{
                            padding: "8px 16px",
                            borderRadius: "8px",
                            background: "rgba(255, 255, 255, 0.08)",
                            border: "1px solid rgba(255, 255, 255, 0.12)",
                            color: "#E5E2D9",
                            fontSize: "16px",
                            fontWeight: 600,
                          }}
                        >
                          {s.trim()}
                        </div>
                      ))
                  : null}
              </div>

              {/* Destination CTA */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#3B82F6", letterSpacing: "0.5px" }}>
                  hireaible.vercel.app ↗
                </span>
                <span style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.45)", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Apply on Official Portal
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
            backgroundColor: "#0B0C0E",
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
