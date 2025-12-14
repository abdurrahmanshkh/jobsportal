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

    const prompt = `You are a senior HR professional from a top multinational company (FAANG level). Analyze this resume thoroughly and provide comprehensive feedback.

Resume Text:
${resumeText}

Extract the following information and provide critical analysis:

1. Profile Information:
   - name: Full name (if available)
   - email: Email address (if available)
   - currentRole: Current job title
   - experience: Total years of professional experience (number)
   - location: Current location

2. Job Search Filters:
   - skills: Array of ALL technical and soft skills (prioritize most relevant)
   - experience: Years of experience (number)
   - preferredLocations: Array of locations from resume or "Remote" if remote work is mentioned
   - preferredJobTypes: Array from [Full-time, Part-time, Contract, Internship, Temporary]
   - industryPreferences: Array of industries/domains
   - salaryExpectation: Estimated annual salary in INR based on experience and skills
   - remotePreference: Boolean - true if resume mentions remote work, WFH, or distributed teams

3. Resume Quality Score (0-100):
   Be harsh and critical like a top MNC HR would be.

4. Strengths (3-5 points):
   What stands out positively?

5. Weaknesses (3-5 critical points):
   What needs immediate improvement?

6. Skill Gaps (3-5 points):
   What skills are missing for current job market?

7. Certification Recommendations (3-5 specific certifications):
   Be specific - include actual certification names like "AWS Certified Solutions Architect", "Google Cloud Professional Data Engineer", etc.

8. Career Advice (2-3 sentences):
   Strategic guidance for career growth.

Respond ONLY with valid JSON in this exact format:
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
    "salaryExpectation": 120000,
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
}`

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    // Parse JSON response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response as JSON")
    }

    const analysis = JSON.parse(jsonMatch[0])

    // Validate structure
    if (!analysis.profile || !analysis.filters || !analysis.resumeScore) {
      throw new Error("Invalid response structure from AI")
    }

    return NextResponse.json(analysis)
  } catch (error) {
    console.error("Resume analysis error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze resume" },
      { status: 500 },
    )
  }
}
