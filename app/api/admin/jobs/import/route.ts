import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { connectToDatabase } from "@/lib/db"
import { Job } from "@/models/Job"
import { verifyToken } from "@/lib/auth"
import { importJobSchema } from "@/lib/validations"
import { normalizeImportedJobDocument, parseJobDocumentsInput } from "@/lib/mongo-json-parser"

const MAX_IMPORT_BATCH_SIZE = 50

const importRequestSchema = z
  .object({
    rawInput: z.string().trim().min(1, "Input cannot be empty").max(500_000, "Input payload too large").optional(),
    jobs: z.array(z.record(z.unknown())).min(1, "Provide at least one job").max(MAX_IMPORT_BATCH_SIZE).optional(),
    regenerateDuplicateSlugs: z.boolean().optional().default(false),
  })
  .refine((data) => Boolean(data.rawInput || data.jobs), {
    message: "Either rawInput or jobs array must be provided",
  })

async function verifyAuth(request: NextRequest) {
  const authHeader = request.headers.get("Authorization")
  if (!authHeader?.startsWith("Bearer ")) {
    return null
  }
  const token = authHeader.slice(7)
  return verifyToken(token)
}

function buildAutoSlug(company: string, title: string, index: number): string {
  const baseSlug = `${company}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  const timePart = Date.now().toString(36)
  const randPart = Math.random().toString(36).slice(2, 6)
  return `${baseSlug || "job"}-${timePart}${index}${randPart}`
}

export async function POST(request: NextRequest) {
  const user = await verifyAuth(request)
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const bodyValidation = importRequestSchema.safeParse(body)
    if (!bodyValidation.success) {
      return NextResponse.json(
        { error: bodyValidation.error.errors[0]?.message || "Invalid request payload" },
        { status: 400 },
      )
    }

    const { rawInput, jobs: rawJobsArray, regenerateDuplicateSlugs } = bodyValidation.data

    let parsedDocs: Record<string, unknown>[]
    try {
      parsedDocs = rawInput ? parseJobDocumentsInput(rawInput) : (rawJobsArray as Record<string, unknown>[])
    } catch (parseErr) {
      return NextResponse.json(
        { error: parseErr instanceof Error ? parseErr.message : "Failed to parse JSON input" },
        { status: 400 },
      )
    }

    if (parsedDocs.length > MAX_IMPORT_BATCH_SIZE) {
      return NextResponse.json(
        { error: `Maximum ${MAX_IMPORT_BATCH_SIZE} jobs can be imported at once.` },
        { status: 400 },
      )
    }

    const fallbackPostedBy = {
      name: user.name || "Admin",
      phone: user.phone || undefined,
    }

    // Validate all documents before any DB writes
    const validatedDocs: z.infer<typeof importJobSchema>[] = []
    const itemErrors: { index: number; title?: string; message: string }[] = []

    for (let i = 0; i < parsedDocs.length; i++) {
      const normalized = normalizeImportedJobDocument(parsedDocs[i], fallbackPostedBy)
      const result = importJobSchema.safeParse(normalized)

      if (!result.success) {
        const firstIssue = result.error.errors[0]
        const fieldPath = firstIssue?.path?.join(".") || "document"
        itemErrors.push({
          index: i + 1,
          title: typeof normalized.title === "string" && normalized.title ? normalized.title : undefined,
          message: `${fieldPath}: ${firstIssue?.message || "Invalid value"}`,
        })
      } else {
        validatedDocs.push(result.data)
      }
    }

    if (itemErrors.length > 0) {
      const first = itemErrors[0]
      return NextResponse.json(
        {
          error: `Validation failed on Job #${first.index}${first.title ? ` (${first.title})` : ""}: ${first.message}`,
          itemErrors,
        },
        { status: 400 },
      )
    }

    await connectToDatabase()

    // Assign slugs & check uniqueness in database + within batch
    const candidateDocs = validatedDocs.map((doc, idx) => ({
      ...doc,
      slug: doc.slug || buildAutoSlug(doc.company, doc.title, idx),
    }))

    const requestedSlugs = candidateDocs.map((d) => d.slug)
    const existingDocs = await Job.find({ slug: { $in: requestedSlugs } })
      .select("slug")
      .lean()
    const existingSlugSet = new Set(existingDocs.map((d) => d.slug))
    const seenInBatch = new Set<string>()
    const conflictingSlugs: string[] = []

    const finalDocs = candidateDocs.map((doc, idx) => {
      let finalSlug = doc.slug
      const isDuplicate = existingSlugSet.has(finalSlug) || seenInBatch.has(finalSlug)

      if (isDuplicate) {
        if (regenerateDuplicateSlugs) {
          do {
            finalSlug = buildAutoSlug(doc.company, doc.title, idx)
          } while (existingSlugSet.has(finalSlug) || seenInBatch.has(finalSlug))
        } else {
          conflictingSlugs.push(finalSlug)
        }
      }

      seenInBatch.add(finalSlug)
      return {
        ...doc,
        slug: finalSlug,
      }
    })

    if (conflictingSlugs.length > 0) {
      return NextResponse.json(
        {
          error: `Duplicate slug already exists: "${conflictingSlugs[0]}". Enable "Auto-fix duplicate slugs" or update the slug.`,
          conflictingSlugs,
        },
        { status: 409 },
      )
    }

    const inserted = await Job.insertMany(finalDocs)

    return NextResponse.json(
      {
        insertedCount: inserted.length,
        jobs: inserted,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error importing jobs:", error)
    return NextResponse.json({ error: "Failed to import jobs. Please verify your JSON and try again." }, { status: 500 })
  }
}
