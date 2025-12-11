"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "sonner"
import { Loader2, Plus, X, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { IJob } from "@/models/Job"

interface JobFormProps {
  job?: IJob | null
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Temporary"]

export function JobForm({ job, open, onClose, onSuccess }: JobFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [skillInput, setSkillInput] = useState("")
  const [requirementInput, setRequirementInput] = useState("")

  const [aiText, setAiText] = useState("")
  const [isExtracting, setIsExtracting] = useState(false)
  const [showAiInput, setShowAiInput] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    remote: false,
    employmentType: "Full-time",
    minExperience: "",
    maxExperience: "",
    salaryMin: "",
    salaryMax: "",
    salaryCurrency: "USD",
    description: "",
    requirements: [] as string[],
    skills: [] as string[],
    applyUrl: "",
    postedByName: "",
    postedByPhone: "",
    source: "",
    logoUrl: "",
    isActive: true,
  })

  useEffect(() => {
    if (job) {
      setFormData({
        title: job.title,
        company: job.company,
        location: job.location || "",
        remote: job.remote,
        employmentType: job.employmentType,
        minExperience: job.minExperience?.toString() || "",
        maxExperience: job.maxExperience?.toString() || "",
        salaryMin: job.salary?.min?.toString() || "",
        salaryMax: job.salary?.max?.toString() || "",
        salaryCurrency: job.salary?.currency || "USD",
        description: job.description,
        requirements: job.requirements || [],
        skills: job.skills || [],
        applyUrl: job.applyUrl,
        postedByName: job.postedBy?.name || "",
        postedByPhone: job.postedBy?.phone || "",
        source: job.source || "",
        logoUrl: job.logoUrl || "",
        isActive: job.isActive,
      })
      setShowAiInput(false)
      setAiText("")
    } else {
      // Pre-fill from localStorage for new jobs
      const adminName = localStorage.getItem("adminName") || ""
      const adminPhone = localStorage.getItem("adminPhone") || ""
      setFormData((prev) => ({
        ...prev,
        postedByName: adminName,
        postedByPhone: adminPhone,
      }))
    }
  }, [job, open])

  const handleAiExtract = async () => {
    if (!aiText.trim()) {
      toast.error("Please paste some text to extract job details")
      return
    }

    setIsExtracting(true)
    try {
      const res = await fetch("/api/ai/extract-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawText: aiText }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to extract job details")
      }

      // Autofill form with extracted data
      setFormData((prev) => ({
        ...prev,
        title: data.title || prev.title,
        company: data.company || prev.company,
        location: data.location || prev.location,
        remote: data.remote ?? prev.remote,
        employmentType: data.employmentType || prev.employmentType,
        minExperience: data.minExperience?.toString() || prev.minExperience,
        maxExperience: data.maxExperience?.toString() || prev.maxExperience,
        salaryMin: data.salary?.min?.toString() || prev.salaryMin,
        salaryMax: data.salary?.max?.toString() || prev.salaryMax,
        salaryCurrency: data.salary?.currency || prev.salaryCurrency,
        description: data.description || prev.description,
        requirements: data.requirements?.length ? data.requirements : prev.requirements,
        skills: data.skills?.length ? data.skills : prev.skills,
        applyUrl: data.applyUrl || prev.applyUrl,
        postedByName: data.postedBy?.name || prev.postedByName,
        postedByPhone: data.postedBy?.phone || prev.postedByPhone,
        source: data.source || prev.source,
      }))

      toast.success("Job details extracted! Please review and adjust if needed.")
      setShowAiInput(false)
      setAiText("")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to extract job details")
    } finally {
      setIsExtracting(false)
    }
  }

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] })
      setSkillInput("")
    }
  }

  const removeSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) })
  }

  const addRequirement = () => {
    if (requirementInput.trim()) {
      setFormData({
        ...formData,
        requirements: [...formData.requirements, requirementInput.trim()],
      })
      setRequirementInput("")
    }
  }

  const removeRequirement = (index: number) => {
    setFormData({
      ...formData,
      requirements: formData.requirements.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const token = localStorage.getItem("adminToken")
    const payload = {
      title: formData.title,
      company: formData.company,
      location: formData.location || "Remote",
      remote: formData.remote,
      employmentType: formData.employmentType,
      minExperience: formData.minExperience ? Number.parseInt(formData.minExperience) : undefined,
      maxExperience: formData.maxExperience ? Number.parseInt(formData.maxExperience) : undefined,
      salary:
        formData.salaryMin || formData.salaryMax
          ? {
              min: formData.salaryMin ? Number.parseInt(formData.salaryMin) : undefined,
              max: formData.salaryMax ? Number.parseInt(formData.salaryMax) : undefined,
              currency: formData.salaryCurrency,
            }
          : undefined,
      description: formData.description,
      requirements: formData.requirements,
      skills: formData.skills,
      applyUrl: formData.applyUrl,
      postedBy: {
        name: formData.postedByName,
        phone: formData.postedByPhone || undefined,
      },
      source: formData.source || undefined,
      logoUrl: formData.logoUrl || undefined,
      isActive: formData.isActive,
    }

    try {
      const url = job ? `/api/admin/jobs/${job._id}` : "/api/admin/jobs"
      const method = job ? "PATCH" : "POST"

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (res.ok) {
        toast.success(job ? "Job updated successfully!" : "Job created successfully!")
        onSuccess()
        onClose()
        router.refresh()
      } else {
        toast.error(data.error || "Failed to save job")
      }
    } catch {
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{job ? "Edit Job" : "Create New Job"}</DialogTitle>
        </DialogHeader>

        {!job && (
          <div className="mb-4">
            {!showAiInput ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAiInput(true)}
                className="w-full gap-2 border-dashed"
              >
                <Sparkles className="h-4 w-4" />
                AI Autofill from LinkedIn / WhatsApp
              </Button>
            ) : (
              <div className="space-y-3 rounded-lg border border-dashed p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <Label className="font-medium">AI Job Extractor</Label>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => {
                      setShowAiInput(false)
                      setAiText("")
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  placeholder="Paste job posting text from LinkedIn, WhatsApp, or any source..."
                  value={aiText}
                  onChange={(e) => setAiText(e.target.value)}
                  rows={5}
                  className="resize-none"
                />
                <Button
                  type="button"
                  onClick={handleAiExtract}
                  disabled={isExtracting || !aiText.trim()}
                  className="w-full gap-2"
                >
                  {isExtracting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Extracting...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Extract Job Details
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground">
                  AI will extract job details and autofill the form. You can review and edit before submitting.
                </p>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company *</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="City, State, Country"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Employment Type</Label>
              <Select
                value={formData.employmentType}
                onValueChange={(value) => setFormData({ ...formData, employmentType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EMPLOYMENT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch
                id="remote"
                checked={formData.remote}
                onCheckedChange={(checked) => setFormData({ ...formData, remote: checked })}
              />
              <Label htmlFor="remote">Remote Position</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="minExp">Min Experience (years)</Label>
              <Input
                id="minExp"
                type="number"
                min="0"
                value={formData.minExperience}
                onChange={(e) => setFormData({ ...formData, minExperience: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxExp">Max Experience (years)</Label>
              <Input
                id="maxExp"
                type="number"
                min="0"
                value={formData.maxExperience}
                onChange={(e) => setFormData({ ...formData, maxExperience: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="salaryMin">Min Salary</Label>
              <Input
                id="salaryMin"
                type="number"
                min="0"
                value={formData.salaryMin}
                onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="salaryMax">Max Salary</Label>
              <Input
                id="salaryMax"
                type="number"
                min="0"
                value={formData.salaryMax}
                onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Input
                id="currency"
                value={formData.salaryCurrency}
                onChange={(e) => setFormData({ ...formData, salaryCurrency: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              rows={5}
              placeholder="Job description (supports basic markdown: **bold**, *italic*)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Skills</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add a skill"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
              />
              <Button type="button" size="icon" onClick={addSkill}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.skills.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-2">
                {formData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1">
                    {skill}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => removeSkill(skill)} />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Requirements</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add a requirement"
                value={requirementInput}
                onChange={(e) => setRequirementInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRequirement())}
              />
              <Button type="button" size="icon" onClick={addRequirement}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {formData.requirements.length > 0 && (
              <ul className="mt-2 space-y-1">
                {formData.requirements.map((req, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <span className="flex-1">• {req}</span>
                    <X
                      className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-foreground"
                      onClick={() => removeRequirement(index)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="applyUrl">Apply URL *</Label>
            <Input
              id="applyUrl"
              type="url"
              placeholder="https://company.com/apply"
              value={formData.applyUrl}
              onChange={(e) => setFormData({ ...formData, applyUrl: e.target.value })}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="postedByName">Posted By (Name) *</Label>
              <Input
                id="postedByName"
                value={formData.postedByName}
                onChange={(e) => setFormData({ ...formData, postedByName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postedByPhone">Posted By (Phone)</Label>
              <Input
                id="postedByPhone"
                value={formData.postedByPhone}
                onChange={(e) => setFormData({ ...formData, postedByPhone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="source">Source</Label>
              <Input
                id="source"
                placeholder="e.g., WhatsApp Group A"
                value={formData.source}
                onChange={(e) => setFormData({ ...formData, source: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logoUrl">Company Logo URL</Label>
              <Input
                id="logoUrl"
                type="url"
                placeholder="https://company.com/logo.png"
                value={formData.logoUrl}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {job ? "Update Job" : "Create Job"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
