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

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" })

    const prompt = `You are an AI job search assistant. A user has described the type of job they're looking for. Extract search filters and provide guidance.

User's Job Description:
${jobDescription}

Based on this description, provide:

1. Extract job search filters:
   - skills: Array of technical and soft skills mentioned or implied
   - experience: Number of years of experience they have or are targeting
   - preferredLocations: Array of locations mentioned (use ["Remote"] if remote is mentioned)
   - preferredJobTypes: Array (Full-time, Part-time, Contract, Internship, Temporary)
   - industryPreferences: Array of industries/domains mentioned
   - salaryExpectation: Number (estimate based on their description, in USD annually)

2. Job search analysis:
   - overallScore: Number between 0-100 (how specific/actionable their description is)
   - strengths: Array of 3-5 clear aspects of their job search
   - weaknesses: Array of 3-5 areas where their description could be more specific
   - missingElements: Array of important details they should consider

3. Job search recommendations:
   - immediateImprovements: Array of 3-5 ways to refine their search
   - skillGaps: Array of in-demand skills in their target area
   - certifications: Array of relevant certifications for their target role
   - careerAdvice: String (2-3 sentences of strategic job search advice)

Respond ONLY with valid JSON in this exact format:
{
  "filters": {
    "skills": ["skill1", "skill2"],
    "experience": 5,
    "preferredLocations": ["location1"],
    "preferredJobTypes": ["Full-time"],
    "industryPreferences": ["industry1"],
    "salaryExpectation": 80000
  },
  "analysis": {
    "overallScore": 75,
    "strengths": ["strength1", "strength2"],
    "weaknesses": ["weakness1", "weakness2"],
    "missingElements": ["element1", "element2"]
  },
  "recommendations": {
    "immediateImprovements": ["improvement1", "improvement2"],
    "skillGaps": ["skill1", "skill2"],
    "certifications": ["cert1", "cert2"],
    "careerAdvice": "Your strategic advice here"
  }
}`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    // Parse JSON response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response as JSON")
    }

    const analysis = JSON.parse(jsonMatch[0])

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Job description analysis error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze job description" },
      { status: 500 },
    )
  }
}
