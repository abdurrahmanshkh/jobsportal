import { z } from "zod"

export const loginSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  password: z.string().min(1, "Password is required"),
})

export const jobSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  company: z.string().min(2, "Company must be at least 2 characters"),
  location: z.string().optional().default("Remote"),
  remote: z.boolean().optional().default(false),
  employmentType: z
    .enum(["Full-time", "Part-time", "Contract", "Internship", "Temporary"])
    .optional()
    .default("Full-time"),
  minExperience: z.number().min(0).optional(),
  maxExperience: z.number().min(0).optional(),
  salary: z
    .object({
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string().optional().default("INR"),
    })
    .optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  requirements: z.array(z.string()).optional().default([]),
  skills: z.array(z.string()).optional().default([]),
  applyUrl: z
    .string()
    .trim()
    .refine(
      (val) => {
        if (!val) return true
        try {
          new URL(val)
          return true
        } catch {
          return false
        }
      },
      { message: "Must be a valid URL" },
    )
    .optional()
    .default(""),
  postedBy: z.object({
    name: z.string().min(2),
    phone: z.string().optional(),
  }),
  source: z.string().optional(),
  logoUrl: z.string().url().optional().or(z.literal("")),
  isActive: z.boolean().optional().default(true),
})

export const importJobSchema = jobSchema.extend({
  slug: z.string().trim().min(2, "Slug must be at least 2 characters").max(180).optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
})

export const searchParamsSchema = z.object({
  q: z.string().optional(),
  location: z.string().optional(),
  remote: z.string().optional(),
  employmentType: z.string().optional(),
  skills: z.string().optional(),
  minExperience: z.string().optional(),
  maxExperience: z.string().optional(),
  salaryMin: z.string().optional(),
  page: z.string().optional().default("1"),
  limit: z.string().optional().default("10"),
  sort: z.string().optional().default("newest"),
})

export type LoginInput = z.infer<typeof loginSchema>
export type JobInput = z.infer<typeof jobSchema>
export type SearchParams = z.infer<typeof searchParamsSchema>
