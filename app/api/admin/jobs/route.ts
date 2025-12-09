import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"
import { verifyToken } from "@/lib/auth"
import { jobSchema } from "@/lib/validations"
import { sanitizeHtml } from "@/lib/sanitize"

async function verifyAuth(request: NextRequest) {
  const authHeader = request.headers.get("Authorization")
  if (!authHeader?.startsWith("Bearer ")) {
    return null
  }
  const token = authHeader.slice(7)
  return verifyToken(token)
}

export async function GET(request: NextRequest) {
  const user = await verifyAuth(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    await connectToDatabase()
    const jobs = await Job.find().sort({ createdAt: -1 }).lean()

    return NextResponse.json({
      data: jobs,
      totalCount: jobs.length,
    })
  } catch (error) {
    console.error("Error fetching admin jobs:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const user = await verifyAuth(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()

    // Validate input
    const validation = jobSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json({ error: validation.error.errors[0].message }, { status: 400 })
    }

    await connectToDatabase()

    // Sanitize description
    const sanitizedData = {
      ...validation.data,
      description: sanitizeHtml(validation.data.description),
    }

    // Generate slug
    const baseSlug = `${sanitizedData.company}-${sanitizedData.title}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
    const slug = `${baseSlug}-${Date.now().toString(36)}`

    const job = new Job({
      ...sanitizedData,
      slug,
    })

    await job.save()

    return NextResponse.json(job, { status: 201 })
  } catch (error) {
    console.error("Error creating job:", error)
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 })
  }
}
