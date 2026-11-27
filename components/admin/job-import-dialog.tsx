"use client"

import type React from "react"

import { useState, useMemo, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { toast } from "sonner"
import {
  Braces,
  Upload,
  Check,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Trash2,
  FileJson,
  Sparkles,
} from "lucide-react"
import { parseJobDocumentsInput, normalizeImportedJobDocument } from "@/lib/mongo-json-parser"
import { importJobSchema } from "@/lib/validations"
import { formatSalaryDisplay } from "@/lib/salary"
import type { z } from "zod"

interface JobImportDialogProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

type ValidatedImportJob = z.infer<typeof importJobSchema>

const AI_SCHEMA_PROMPT = `Extract the job details from the text/poster below and return ONLY valid JSON matching this exact structure (return a JSON array [...] if there are multiple jobs, or a single JSON object {...} if there is one job):

{
  "title": "Job Title",
  "company": "Company Name",
  "location": "City, State or Pan India or Remote",
  "remote": false,
  "employmentType": "Full-time",
  "minExperience": 0,
  "maxExperience": 2,
  "salary": {
    "min": 50000,
    "max": 120000,
    "currency": "INR"
  },
  "description": "Detailed Markdown formatted job description with **Section Headings**",
  "requirements": ["Requirement 1", "Requirement 2"],
  "skills": ["Skill 1", "Skill 2"],
  "applyUrl": "https://... (leave empty string \"\" for walk-in / offline interviews without a link)",
  "source": "Company Career Page / LinkedIn / Notice",
  "isActive": true
}

Rules:
- Convert annual CTC to monthly salary in INR (e.g. 6 LPA = 50000). Omit salary if not mentioned.
- employmentType must be one of: "Full-time", "Part-time", "Contract", "Internship", "Temporary".
- Leave applyUrl as "" if it is a walk-in or offline interview with no application link.`

export function JobImportDialog({ open, onClose, onSuccess }: JobImportDialogProps) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [rawInput, setRawInput] = useState("")
  const [regenerateDuplicateSlugs, setRegenerateDuplicateSlugs] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null)
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [adminFallback, setAdminFallback] = useState<{ name: string; phone?: string }>({ name: "Admin" })

  useEffect(() => {
    if (open) {
      const adminName = localStorage.getItem("adminName") || "Admin"
      const adminPhone = localStorage.getItem("adminPhone") || undefined
      setAdminFallback({ name: adminName, phone: adminPhone })
      setSubmitError(null)
    }
  }, [open])

  const parsedPreview = useMemo<{
    jobs: ValidatedImportJob[]
    error: string | null
  }>(() => {
    if (!rawInput.trim()) {
      return { jobs: [], error: null }
    }

    try {
      const docs = parseJobDocumentsInput(rawInput)
      if (docs.length > 50) {
        return { jobs: [], error: "Maximum 50 jobs can be imported in a single batch." }
      }

      const validated: ValidatedImportJob[] = []
      for (let i = 0; i < docs.length; i++) {
        const normalized = normalizeImportedJobDocument(docs[i], adminFallback)
        const result = importJobSchema.safeParse(normalized)
        if (!result.success) {
          const issue = result.error.errors[0]
          const path = issue?.path?.join(".") || "document"
          const label = typeof normalized.title === "string" && normalized.title ? ` (${normalized.title})` : ""
          return {
            jobs: [],
            error: `Job #${i + 1}${label} — ${path}: ${issue?.message || "Invalid value"}`,
          }
        }
        validated.push(result.data)
      }

      return { jobs: validated, error: null }
    } catch (err) {
      return {
        jobs: [],
        error: err instanceof Error ? err.message : "Invalid JSON / document syntax",
      }
    }
  }, [rawInput, adminFallback])

  const handleFileRead = async (file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File size must be less than 2MB")
      return
    }

    const lowerName = file.name.toLowerCase()
    if (!lowerName.endsWith(".json") && !lowerName.endsWith(".txt") && file.type !== "application/json" && file.type !== "text/plain") {
      toast.error("Please upload a .json or .txt file")
      return
    }

    try {
      const text = await file.text()
      setRawInput(text)
      setUploadedFileName(file.name)
      setSubmitError(null)
      toast.success(`Loaded ${file.name}`)
    } catch {
      toast.error("Failed to read file contents")
    }
  }

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      await handleFileRead(file)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      await handleFileRead(file)
    }
  }

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_SCHEMA_PROMPT)
      setCopiedPrompt(true)
      toast.success("AI schema prompt copied! Paste it into ChatGPT or Gemini.")
      setTimeout(() => setCopiedPrompt(false), 2000)
    } catch {
      toast.error("Could not copy to clipboard")
    }
  }

  const handleClose = () => {
    if (isSubmitting) return
    setSubmitError(null)
    onClose()
  }

  const handleImport = async () => {
    if (parsedPreview.jobs.length === 0 || parsedPreview.error) {
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const token = localStorage.getItem("adminToken")
      const res = await fetch("/api/admin/jobs/import", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jobs: parsedPreview.jobs,
          regenerateDuplicateSlugs,
        }),
      })

      const data = await res.json()

      if (res.status === 401) {
        localStorage.removeItem("adminToken")
        toast.error("Session expired. Please log in again.")
        router.push("/admin/login")
        return
      }

      if (!res.ok) {
        const message = data.error || "Failed to import jobs"
        setSubmitError(message)
        toast.error(message)
        return
      }

      const count = data.insertedCount ?? parsedPreview.jobs.length
      toast.success(`Successfully imported ${count} ${count === 1 ? "job" : "jobs"}!`)
      setRawInput("")
      setUploadedFileName(null)
      setSubmitError(null)
      onSuccess()
      onClose()
      router.refresh()
    } catch {
      const message = "Network error while importing jobs. Please try again."
      setSubmitError(message)
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayError = submitError || parsedPreview.error
  const validCount = parsedPreview.jobs.length

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[90vh] overflow-y-auto w-[calc(100vw-1.5rem)] sm:max-w-3xl border-border bg-background p-4 sm:p-6">
        <DialogHeader className="border-b border-border/80 pb-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
              [ DIRECT DOCUMENT INGESTION ]
            </span>
          </div>
          <DialogTitle className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Import Jobs from JSON
          </DialogTitle>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Paste a single document or an array of documents from ChatGPT, Gemini, or MongoDB Compass — or upload a <code className="font-mono text-xs text-foreground">.json</code> file.
          </p>
        </DialogHeader>

        <div className="space-y-4 py-2 min-w-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.txt,application/json,text/plain"
                onChange={handleFileInputChange}
                className="hidden"
                id="json-file-upload"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="h-9 font-mono text-xs border-border bg-card"
              >
                <Upload className="mr-1.5 h-3.5 w-3.5 text-primary" />
                Upload .json File
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyPrompt}
                className="h-9 font-mono text-xs border-border bg-card"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-500" />
                    Copied Prompt
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-1.5 h-3.5 w-3.5 text-primary" />
                    Copy AI Prompt
                  </>
                )}
              </Button>

              {uploadedFileName && (
                <Badge variant="outline" className="font-mono text-[11px] gap-1.5 border-border bg-muted/40">
                  <FileJson className="h-3 w-3 text-primary" />
                  <span className="max-w-[140px] truncate">{uploadedFileName}</span>
                </Badge>
              )}
            </div>

            {rawInput.trim() && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setRawInput("")
                  setUploadedFileName(null)
                  setSubmitError(null)
                }}
                className="h-9 font-mono text-xs text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                Clear
              </Button>
            )}
          </div>

          {/* Code Input / Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={(e) => {
              e.preventDefault()
              setIsDragging(false)
            }}
            onDrop={handleDrop}
            className={`relative rounded-xl transition-all ${
              isDragging ? "ring-2 ring-primary bg-primary/5" : ""
            }`}
          >
            <Label htmlFor="json-import-textarea" className="sr-only">
              Job JSON Document Input
            </Label>
            <Textarea
              id="json-import-textarea"
              value={rawInput}
              onChange={(e) => {
                setRawInput(e.target.value)
                if (submitError) setSubmitError(null)
              }}
              placeholder={`Paste single object { ... } or array [ { ... }, { ... } ]\n\nSupports:\n• Standard JSON ("title": "...")\n• MongoDB Compass / Shell syntax (title: '...', NumberInt('0'), ISODate('...'))\n• Markdown code blocks copied directly from ChatGPT or Gemini`}
              rows={10}
              spellCheck={false}
              className="min-h-[210px] max-h-[340px] font-mono text-xs leading-relaxed border-border bg-card text-foreground resize-y"
            />
          </div>

          {/* Validation & Live Preview */}
          {displayError ? (
            <Alert variant="destructive" className="font-sans text-xs">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <AlertDescription className="ml-2 break-words">{displayError}</AlertDescription>
            </Alert>
          ) : validCount > 0 ? (
            <div className="space-y-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">
                    {validCount} {validCount === 1 ? "job document" : "job documents"} validated & ready
                  </span>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Review below before inserting
                </span>
              </div>

              <div className="max-h-[210px] overflow-y-auto space-y-2 pr-1">
                {parsedPreview.jobs.map((job, idx) => {
                  const salaryText = formatSalaryDisplay(job.salary, { compact: true, period: "mo" })
                  return (
                    <div
                      key={idx}
                      className="rounded-lg border border-border/80 bg-card p-3 flex flex-col gap-1.5 min-w-0"
                    >
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
                              #{idx + 1}
                            </span>
                            <p className="font-heading text-sm font-bold text-foreground truncate">
                              {job.title}
                            </p>
                          </div>
                          <p className="font-sans text-xs text-muted-foreground truncate mt-0.5">
                            {job.company} • {job.location} • {job.employmentType}
                          </p>
                        </div>

                        <Badge
                          variant="outline"
                          className={`shrink-0 font-mono text-[10px] uppercase ${
                            job.remote
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                              : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                          }`}
                        >
                          {job.remote ? "Remote" : "On-site"}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-border/50 font-mono text-[10px] text-muted-foreground">
                        {salaryText && (
                          <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold">
                            {salaryText}
                          </span>
                        )}
                        <span className="px-1.5 py-0.5 rounded bg-muted">
                          {job.skills.length} skills
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-muted">
                          {job.applyUrl ? "Apply URL set" : "Walk-in / No URL"}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-muted truncate max-w-[200px]">
                          {job.slug ? `slug: ${job.slug}` : "slug: auto-generated"}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-border/70 bg-muted/30 p-3 flex items-start gap-2.5 text-xs text-muted-foreground">
              <Braces className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-medium text-foreground">Supports single or batch import (up to 50 jobs)</p>
                <p className="leading-relaxed">
                  Handles standard JSON as well as MongoDB Shell / Compass syntax (<code className="font-mono text-[11px]">NumberInt</code>, <code className="font-mono text-[11px]">ISODate</code>, unquoted keys, single quotes). Existing <code className="font-mono text-[11px]">_id</code> and <code className="font-mono text-[11px]">__v</code> fields are safely stripped.
                </p>
              </div>
            </div>
          )}

          {/* Duplicate Slug Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-lg border border-border/80 bg-card/70 p-3">
            <div className="min-w-0">
              <Label htmlFor="regenerate-slugs" className="font-mono text-xs font-semibold text-foreground cursor-pointer">
                Auto-fix duplicate slugs
              </Label>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                If a pasted document&apos;s <code className="font-mono">slug</code> already exists in the database, generate a new unique suffix instead of blocking.
              </p>
            </div>
            <Switch
              id="regenerate-slugs"
              checked={regenerateDuplicateSlugs}
              onCheckedChange={setRegenerateDuplicateSlugs}
            />
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-2.5 pt-4 border-t border-border/80">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="h-10 px-5 font-mono text-xs uppercase tracking-wider border-border w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleImport}
              disabled={isSubmitting || validCount === 0 || Boolean(parsedPreview.error)}
              className="h-10 px-6 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm border-0 w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Braces className="mr-2 h-4 w-4" />
                  {validCount > 1 ? `Import ${validCount} Jobs` : "Import Job"}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
