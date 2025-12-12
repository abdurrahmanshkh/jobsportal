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

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" })

    const prompt = `You are a senior HR professional from a top multinational company (FAANG level). Analyze this resume thoroughly and provide:

1. Extract job search filters:
   - skills: Array of technical and soft skills mentioned
   - experience: Number of years of experience (analyze job history dates)
   - preferredLocations: Array of locations mentioned or inferred from past work
   - preferredJobTypes: Array (Full-time, Part-time, Contract, Internship, Temporary)
   - industryPreferences: Array of industries/domains
   - salaryExpectation: Number (estimate based on experience and role, in USD annually)

2. Resume quality analysis (be critical like a top MNC HR):
   - overallScore: Number between 0-100
   - strengths: Array of 3-5 key strengths
   - weaknesses: Array of 3-5 critical weaknesses
   - missingElements: Array of elements that MUST be added

3. Actionable recommendations:
   - immediateImprovements: Array of 3-5 changes to make NOW
   - skillGaps: Array of skills to learn for current job market
   - certifications: Array of specific certifications that would boost profile (be specific with names)
   - careerAdvice: String (2-3 sentences of strategic career guidance)

Resume Text:
${resumeText}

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
    console.error("Resume analysis error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze resume" },
      { status: 500 },
    )
  }
}
