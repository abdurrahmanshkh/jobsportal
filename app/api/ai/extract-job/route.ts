// app/api/ai/extract-job/route.ts
import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextResponse } from "next/server"

// Initialize Gemini with API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export async function POST(request: Request) {
  try {
    const { rawText } = await request.json()

    if (!rawText || typeof rawText !== "string") {
      return NextResponse.json({ error: "Missing or invalid rawText" }, { status: 400 })
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 500 })
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash-lite",
      generationConfig: {
        responseMimeType: "application/json",
      },
    })

    const prompt = `
      You are an AI assistant built to extract job details from unstructured text (LinkedIn posts, WhatsApp messages, etc.) for a job board.
      
      **Input Text:**
      "${rawText}"

      **Extraction Rules:**
      1. Extract the data exactly into the JSON structure defined below.
      2. **Description:** Convert the role summary, responsibilities, and "why join us" sections into a clean **Markdown** string. Use bold (**text**) and italics (*text*) if required. EXCLUDE Salary, Requirements, and Skills from the description if they are captured in their own fields.
      3. **Experience:** Extract distinct numbers for minExperience and maxExperience. If only "5+ years" is written, set min=5 and max=null.
      4. **Salary:** Extract monthly min, max, and currency in numbers. IMPORTANT: All salaries must be monthly. If salary in text is given as annual (e.g., "12 LPA", "12,00,000 per annum", "$120k/yr"), convert it to monthly by dividing by 12 (e.g., 12 LPA becomes 100000). If text says "50k/month" or "50,000 per month", keep it as 50000.
      5. **Remote:** Boolean true/false based on keywords like "Remote", "Work from home", "Anywhere".
      6. **HR Contact:** Extract HR/recruiter email and phone number separately for fallback application links.
      7. **Missing Data:** If a field is not found, return null.

      **Required Output JSON Schema:**
      {
        "title": "String or null",
        "company": "String or null",
        "location": "String or null",
        "remote": "Boolean",
        "employmentType": "String (e.g., Full-time, Contract, Part-time) or null",
        "minExperience": "Number or null",
        "maxExperience": "Number or null",
        "salary": {
          "min": "Number or null",
          "max": "Number or null",
          "currency": "String or null"
        },
        "description": "String (Markdown formatted) or null",
        "requirements": ["String array of requirements"],
        "skills": ["String array of technical skills/tags"],
        "applyUrl": "String (direct application URL) or null",
        "hrEmail": "String (HR/recruiter email if found) or null",
        "hrPhone": "String (HR/recruiter phone number if found, include country code if available) or null",
        "postedBy": {
          "name": "String (Name of recruiter if present) or null",
          "phone": "String (Phone number if present) or null"
        },
        "source": "String (e.g., LinkedIn, WhatsApp, or Unknown)"
      }
    `

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    // Parse the JSON string returned by Gemini
    const extractedData = JSON.parse(text)

    extractedData.requirements = Array.isArray(extractedData.requirements) ? extractedData.requirements : []
    extractedData.skills = Array.isArray(extractedData.skills) ? extractedData.skills : []

    let finalApplyUrl = extractedData.applyUrl

    if (!finalApplyUrl || finalApplyUrl.trim() === "") {
      // Try email fallback
      if (extractedData.hrEmail && extractedData.hrEmail.trim() !== "") {
        finalApplyUrl = `mailto:${extractedData.hrEmail.trim()}`
      }
      // Try WhatsApp fallback
      else if (extractedData.hrPhone && extractedData.hrPhone.trim() !== "") {
        // Clean the phone number - remove spaces, dashes, parentheses
        const cleanPhone = extractedData.hrPhone.replace(/[\s\-$$$$]/g, "")
        // Ensure it starts with country code (add + if not present and looks like intl number)
        const formattedPhone = cleanPhone.startsWith("+") ? cleanPhone.substring(1) : cleanPhone
        finalApplyUrl = `https://wa.me/${formattedPhone}`
      }
    }

    // Return the extracted data with the resolved applyUrl
    return NextResponse.json({
      ...extractedData,
      applyUrl: finalApplyUrl,
    })
  } catch (error) {
    console.error("Error extracting job details:", error)
    return NextResponse.json({ error: "Failed to extract job details" }, { status: 500 })
  }
}
