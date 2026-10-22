// app/api/ai/analyze-job-description/route.ts
import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export async function POST(request: Request) {
  try {
    const { jobDescription } = await request.json()

    if (!jobDescription || jobDescription.trim().length === 0) {
      return NextResponse.json({ error: "Job description is required" }, { status: 400 })
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured. Please add GEMINI_API_KEY to environment variables." },
        { status: 500 },
      )
    }

    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" })

    const prompt = `You are an AI job search assistant. A user has described the type of job they're looking for. Extract ONLY the search filters from their description.

User's Job Description:
${jobDescription}

Extract job search filters:
- skills: Array of technical and soft skills mentioned or implied (extract ALL relevant skills)
- experience: Number of years of experience they have or are targeting (default to 2 if unclear)
- preferredLocations: Array of locations mentioned (use ["Remote"] if remote is mentioned, ["Any"] if not specified)
- preferredJobTypes: Array from (Full-time, Part-time, Contract, Internship, Temporary) - default to ["Full-time"] if unclear
- industryPreferences: Array of industries/domains mentioned
- salaryExpectation: Number (estimate based on their description, in INR monthly - default to null if not mentioned). If not monthly, convert to monthly (e.g. if annual CTC/LPA is mentioned, divide by 12).
- remotePreference: Boolean - true if they mention remote work, WFH, work from home, distributed, or similar terms

Respond ONLY with valid JSON in this exact format (no analysis, no recommendations):
{
  "filters": {
    "skills": ["skill1", "skill2", "skill3"],
    "experience": 3,
    "preferredLocations": ["San Francisco", "Remote"],
    "preferredJobTypes": ["Full-time"],
    "industryPreferences": ["Technology", "SaaS"],
    "salaryExpectation": 45000,
    "remotePreference": true
  }
}`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response as JSON")
    }

    const analysis = JSON.parse(jsonMatch[0])

    if (!analysis.filters) {
      throw new Error("Invalid response structure from AI")
    }

    analysis.filters.skills = Array.isArray(analysis.filters.skills) ? analysis.filters.skills : []
    analysis.filters.preferredLocations = Array.isArray(analysis.filters.preferredLocations) ? analysis.filters.preferredLocations : []
    analysis.filters.preferredJobTypes = Array.isArray(analysis.filters.preferredJobTypes) ? analysis.filters.preferredJobTypes : []
    analysis.filters.industryPreferences = Array.isArray(analysis.filters.industryPreferences) ? analysis.filters.industryPreferences : []

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Job description analysis error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze job description" },
      { status: 500 },
    )
  }
}
