import mongoose, { Schema, type Document, type Model } from "mongoose"

export interface IJob extends Document {
  title: string
  company: string
  location: string
  remote: boolean
  employmentType: "Full-time" | "Part-time" | "Contract" | "Internship" | "Temporary"
  minExperience?: number
  maxExperience?: number
  salary?: {
    min?: number
    max?: number
    currency?: string
  }
  description: string
  requirements: string[]
  skills: string[]
  applyUrl: string
  postedBy: {
    name: string
    phone?: string
  }
  slug: string
  isActive: boolean
  source?: string
  logoUrl?: string
  createdAt: Date
  updatedAt: Date
}

const JobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, default: "Remote", trim: true },
    remote: { type: Boolean, default: false },
    employmentType: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship", "Temporary"],
      default: "Full-time",
    },
    minExperience: { type: Number, min: 0 },
    maxExperience: { type: Number, min: 0 },
    salary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: "USD" },
    },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    skills: [{ type: String }],
    applyUrl: { type: String, required: true },
    postedBy: {
      name: { type: String, required: true },
      phone: { type: String },
    },
    slug: { type: String, unique: true, required: true },
    isActive: { type: Boolean, default: true },
    source: { type: String },
    logoUrl: { type: String },
  },
  { timestamps: true },
)

// Text index for full-text search
JobSchema.index({ title: "text", company: "text", description: "text", skills: "text" })

// Index for slug lookups
JobSchema.index({ slug: 1 })

// Index for filtering
JobSchema.index({ isActive: 1, createdAt: -1 })
JobSchema.index({ location: 1 })
JobSchema.index({ employmentType: 1 })
JobSchema.index({ remote: 1 })

// Generate slug before saving
JobSchema.pre("save", function () {
  if (!this.slug || this.isModified("title") || this.isModified("company")) {
    const baseSlug = `${this.company}-${this.title}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
    this.slug = `${baseSlug}-${this._id?.toString().slice(-6) || Date.now().toString(36)}`
  }
})

export const Job: Model<IJob> = mongoose.models.Job || mongoose.model<IJob>("Job", JobSchema)
