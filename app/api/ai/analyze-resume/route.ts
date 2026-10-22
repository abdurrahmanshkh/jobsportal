// app/api/ai/analyze-resume/route.ts
import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export async function POST(request: Request) {
  try {
    const { resumeText } = await request.json()

    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json({ error: "Resume text is required" }, { status: 400 })
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured. Please add GEMINI_API_KEY to environment variables." },
        { status: 500 },
      )
    }

    // Use the cost-efficient flash-lite variant
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" })

    // Comprehensive, role-adaptive prompt (covers many roles and instructs to adapt to unknown roles)
    const prompt = `
You are a senior HR professional / hiring manager at a top multinational (FAANG-level). Analyze the resume text between <<RESUME_START>> and <<RESUME_END>> and return ONLY valid JSON that exactly matches the required response format (no extra keys, no commentary).

CRITICAL: Detect the candidate's primary role(s) and seniority and adapt all parts of your analysis to that role. Use role-specific rubrics (examples below) and if the resume describes a role not listed, automatically map it to the closest category and tailor recommendations accordingly.

Example role categories to consider (not exhaustive — adapt automatically to others):
- Software Engineering (Frontend, Backend, Fullstack, Mobile, Embedded, Game, Graphics)
- Data & ML (Data Engineer, Data Scientist, ML Engineer, Research Scientist)
- DevOps / SRE / Cloud / Infrastructure / Security
- QA / Test Engineering / Automation / Performance
- Product (Product Manager, Associate PM, Growth PM)
- UX / UI / Visual / Motion / Service / Product Design
- Design Engineering (Figma/Protoyping / Design Systems)
- Marketing (Growth, Content, Brand, Performance/SEM/SEO, Social)
- Sales & BizDev (Inside Sales, Enterprise Sales, Account Executive, SDR/BDR, Channel/Partnerships, Customer Success)
- Finance / Accounting / FP&A / Risk / Audit
- Operations / Supply Chain / Logistics / Procurement
- HR / Talent / Recruiting / L&D
- Legal / Compliance / Contracts
- Consulting / Strategy / Management
- Healthcare / Clinical / Pharma / Medical Affairs
- Education / Instructional Design / Research / Academia
- Creative / Content / Copywriting / Multimedia / Video / Audio
- Retail / Hospitality / Real Estate / FMCG / Manufacturing
If you encounter an uncommon role, infer the role's core function (engineering, data, product, sales, marketing, design, operations, etc.) and apply that rubric.

Role-specific rubric highlights (tailor advice):
- Engineering: code quality, architecture, systems design, testing, CI/CD, infra, OSS/GitHub presence, quantifiable impact.
- Data/ML: data pipelines, modeling, metrics, experiments, reproducibility, model performance, tools (Spark, SQL, Python, PyTorch/TensorFlow).
- DevOps/SRE: uptime/SLAs, automation, monitoring, IaC, cloud (AWS/GCP/Azure), incident response.
- Design: portfolio links, case studies, process, outcomes, tools (Figma/Sketch/Adobe).
- Marketing: campaign metrics, channel mix, ROI/CPA, analytics, SEO/SEM, martech stacks.
- Sales: quota attainment, deal sizes, pipeline, CRM, enterprise vs SMB focus.
- Product: roadmap ownership, KPIs, product outcomes, experiments, cross-functional leadership.
- Operations/Finance/HR: process metrics, cost savings, scale, compliance outcomes.

Formatting & scoring(Include everything from skills, experience, location, preferences, resume format, clarity, relevance, metrics, role fit):
- Be strict: resumeScore 0–100 (integer). Evaluate format, clarity, relevance, metrics, and role fit.
- Provide 3–5 concise strengths, 3–5 critical weaknesses, and 3–5 skill gaps.
- Provide 3–5 targeted certification recommendations (use real cert names).
- careerAdvice: 2–3 sentences, role-aware and strategic.
- salaryExpectation: estimate monthly salary in INR (i.e. INR/month) rounded to nearest 1,000 INR (e.g., 25000, 50000, 80000, 150000). If candidate mentions annual CTC/LPA, convert to monthly by dividing by 12.

Resume Text:
<<RESUME_START>>
${resumeText}
<<RESUME_END>>

Return EXACTLY this JSON structure and nothing else (no surrounding text) — maintain these keys and types:

{
  "profile": {
    "name": "John Doe",
    "email": "john@example.com",
    "currentRole": "Software Engineer",
    "experience": 5,
    "location": "San Francisco, CA"
  },
  "filters": {
    "skills": ["JavaScript", "React", "Node.js"],
    "experience": 5,
    "preferredLocations": ["San Francisco", "Remote"],
    "preferredJobTypes": ["Full-time"],
    "industryPreferences": ["Technology", "SaaS"],
    "salaryExpectation": 60000,
    "remotePreference": true
  },
  "resumeScore": 75,
  "strengths": [
    "Strong technical skills in modern frameworks",
    "Clear progression in career",
    "Quantifiable achievements"
  ],
  "weaknesses": [
    "Missing industry certifications",
    "Limited leadership experience",
    "Weak project descriptions"
  ],
  "skillGaps": [
    "Cloud computing (AWS/Azure)",
    "System design",
    "DevOps practices"
  ],
  "certificationRecommendations": [
    "AWS Certified Solutions Architect - Associate",
    "Google Cloud Professional Cloud Architect",
    "Certified Kubernetes Administrator (CKA)"
  ],
  "careerAdvice": "Focus on gaining cloud architecture experience and obtaining relevant certifications. Consider taking on more leadership roles in projects to demonstrate team management skills."
}
`

    // call the model
    const result = await model.generateContent(prompt)

    // Robust parsing that handles different response shapes across SDK versions
    let rawText = ""
    // 1) Preferred: response.text() (some SDK variants)
    try {
      if (result?.response?.text && typeof result.response.text === "function") {
        rawText = await result.response.text()
      } else if (result?.response && typeof result.response === "string") {
        rawText = result.response
      }
    } catch (e) {
      // ignore and try other shapes
    }

    // 2) Try other common shapes returned by different SDK versions/providers
    if (!rawText) {
      // SDKs sometimes return output -> [{ content: [{ type: "output_text", text: "..." }] }]
      try {
        if (Array.isArray((result as any)?.output) && (result as any).output.length > 0) {
          const out = (result as any).output[0]
          if (Array.isArray(out.content) && out.content[0]?.text) {
            rawText = out.content[0].text
          }
        }
      } catch (e) { /* ignore */ }
    }

    if (!rawText) {
      // Another common shape: result.candidates or result.outputText
      rawText =
        (result as any)?.outputText ||
        (result as any)?.candidates?.[0]?.message ||
        (result as any)?.candidates?.[0]?.content ||
        typeof result === "string"
          ? (result as any)
          : ""
    }

    // Final fallback: stringify whole object (useful for debugging)
    if (!rawText) {
      rawText = JSON.stringify(result)
    }

    // Try to parse JSON directly. The response SHOULD be strict JSON thanks to responseMimeType+schema.
    let analysis: any = null
    try {
      analysis = JSON.parse(rawText)
    } catch (firstErr) {
      // Fallback: try to extract first {...} JSON block
      const jsonMatch = String(rawText).match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        try {
          analysis = JSON.parse(jsonMatch[0])
        } catch (secondErr) {
          // parsing failed
          console.error("JSON parse error (secondary):", secondErr)
        }
      }
    }

    // If still no analysis, return a helpful error with a short snippet of rawText for debugging
    if (!analysis) {
      console.error("Failed to parse AI response. Raw model output:", rawText)
      const snippet = (rawText || "").slice(0, 2000) // truncated snippet
      return NextResponse.json(
        {
          error: "Failed to parse AI response as JSON",
          debugSnippet: snippet,
        },
        { status: 500 },
      )
    }

    // Basic structural validation
    if (!analysis.profile || !analysis.filters || typeof analysis.resumeScore !== "number") {
      console.error("Invalid structure from AI:", analysis)
      return NextResponse.json(
        { error: "Invalid response structure from AI", sample: analysis },
        { status: 500 },
      )
    }

    analysis.strengths = Array.isArray(analysis.strengths) ? analysis.strengths : []
    analysis.weaknesses = Array.isArray(analysis.weaknesses) ? analysis.weaknesses : []
    analysis.skillGaps = Array.isArray(analysis.skillGaps) ? analysis.skillGaps : []
    analysis.certificationRecommendations = Array.isArray(analysis.certificationRecommendations) ? analysis.certificationRecommendations : []
    
    analysis.filters.skills = Array.isArray(analysis.filters.skills) ? analysis.filters.skills : []
    analysis.filters.preferredLocations = Array.isArray(analysis.filters.preferredLocations) ? analysis.filters.preferredLocations : []
    analysis.filters.preferredJobTypes = Array.isArray(analysis.filters.preferredJobTypes) ? analysis.filters.preferredJobTypes : []
    analysis.filters.industryPreferences = Array.isArray(analysis.filters.industryPreferences) ? analysis.filters.industryPreferences : []

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Resume analysis error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze resume" },
      { status: 500 },
    )
  }
}
