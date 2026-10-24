import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"
import type { IJob } from "@/models/Job"
import type { FilterQuery } from "mongoose"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase()

    const searchParams = request.nextUrl.searchParams
    const q = searchParams.get("q")
    const location = searchParams.get("location")
    const remote = searchParams.get("remote")
    const employmentType = searchParams.get("employmentType")
    const minExperience = searchParams.get("minExperience")
    const maxExperience = searchParams.get("maxExperience")
    const salaryMin = searchParams.get("salaryMin")
    const skills = searchParams.get("skills")

    // Robust pagination parameter parsing & sanitization
    const rawPage = Number.parseInt(searchParams.get("page") || "1", 10)
    const rawLimit = Number.parseInt(searchParams.get("limit") || "12", 10)
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 50) : 12
    const sort = searchParams.get("sort") || "newest"

    const skip = (page - 1) * limit
    const filter: FilterQuery<IJob> = { isActive: true }

    // Text search
    if (q) {
      filter.$text = { $search: q }
    }

    // Location filter
    if (location) {
      filter.location = { $regex: location, $options: "i" }
    }

    // Remote filter
    if (remote === "true") {
      filter.remote = true
    }

    // Employment type filter
    if (employmentType && employmentType !== "all") {
      filter.employmentType = employmentType
    }

    // Experience filter
    if (minExperience) {
      filter.maxExperience = { $gte: Number.parseInt(minExperience) }
    }
    if (maxExperience) {
      filter.minExperience = { $lte: Number.parseInt(maxExperience) }
    }

    // Salary filter
    if (salaryMin) {
      filter["salary.max"] = { $gte: Number.parseInt(salaryMin) }
    }

    // Skills filter
    if (skills) {
      const skillArray = skills.split(",").map((s) => s.trim())
      filter.skills = { $in: skillArray }
    }

    // Sort options
    let sortQuery: Record<string, 1 | -1 | { $meta: "textScore" }> = { createdAt: -1 }
    if (sort === "relevant" && q) {
      sortQuery = { score: { $meta: "textScore" }, createdAt: -1 }
    } else if (sort === "oldest") {
      sortQuery = { createdAt: 1 }
    }

    const [jobs, totalCount] = await Promise.all([
      q
        ? Job.find(filter, { score: { $meta: "textScore" } })
            .sort(sortQuery)
            .skip(skip)
            .limit(limit)
            .lean()
        : Job.find(filter).sort(sortQuery).skip(skip).limit(limit).lean(),
      Job.countDocuments(filter),
    ])

    return NextResponse.json({
      data: jobs,
      page,
      totalPages: Math.ceil(totalCount / limit),
      totalCount,
    })
  } catch (error) {
    console.error("Error fetching jobs:", error)
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}
