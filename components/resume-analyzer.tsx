"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Upload,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Award,
  Target,
  Loader2,
  X,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Filter,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { extractTextFromPDF } from "@/lib/pdf-extractor"
import { formatCompactNumber } from "@/lib/salary"

interface ResumeAnalysis {
  profile: {
    name?: string
    email?: string
    currentRole?: string
    experience: number
    location?: string
  }
  filters: {
    skills: string[]
    experience: number
    preferredLocations: string[]
    preferredJobTypes: string[]
    industryPreferences: string[]
    salaryExpectation: number
    remotePreference?: boolean
  }
  resumeScore: number
  strengths: string[]
  weaknesses: string[]
  skillGaps: string[]
  certificationRecommendations: string[]
  careerAdvice: string
}

interface JobSearchFilters {
  filters: {
    skills: string[]
    experience: number
    preferredLocations: string[]
    preferredJobTypes: string[]
    industryPreferences: string[]
    salaryExpectation: number
    remotePreference?: boolean
  }
}

export function ResumeAnalyzer() {
  const router = useRouter()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysis | null>(null)
  const [jobSearchFilters, setJobSearchFilters] = useState<JobSearchFilters | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hasStoredResume, setHasStoredResume] = useState(false)
  const [hasStoredJobSearch, setHasStoredJobSearch] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [jobDescription, setJobDescription] = useState("")
  const [activeMode, setActiveMode] = useState<"resume" | "jobSearch" | null>(null)
  const [activeTab, setActiveTab] = useState<string>("upload")

  useEffect(() => {
    const handleHash = () => {
      if (typeof window === "undefined") return
      const hash = window.location.hash
      if (hash === "#ai-matcher" || hash === "#ai-match-studio" || hash === "#match-studio") {
        setActiveMode(null)
        setActiveTab("describe")
        const el = document.getElementById("ai-match-studio") || document.getElementById("ai-matcher")
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      } else if (hash === "#resume-analyzer" || hash === "#resume-ats" || hash === "#resume-score") {
        setActiveMode(null)
        setActiveTab("upload")
        const el = document.getElementById("resume-analyzer") || document.getElementById("resume-ats") || document.getElementById("ai-match-studio")
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }
    }

    const timer = setTimeout(handleHash, 100)
    window.addEventListener("hashchange", handleHash)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("hashchange", handleHash)
    }
  }, [])

  useEffect(() => {
    const storedResume = localStorage.getItem("resumeAnalysis")
    if (storedResume) {
      try {
        const parsed = JSON.parse(storedResume)
        setResumeAnalysis(parsed)
        setHasStoredResume(true)
      } catch (e) {
        console.error("Failed to parse stored resume analysis:", e)
      }
    }

    const storedJobSearch = localStorage.getItem("jobSearchFilters")
    if (storedJobSearch) {
      try {
        const parsed = JSON.parse(storedJobSearch)
        setJobSearchFilters(parsed)
        setHasStoredJobSearch(true)
      } catch (e) {
        console.error("Failed to parse stored job search:", e)
      }
    }
  }, [])

  const handleTextAnalysis = async () => {
    if (!jobDescription.trim() || jobDescription.trim().length < 50) {
      setError("Please provide a more detailed job description (at least 50 characters)")
      return
    }

    setIsAnalyzing(true)
    setError(null)

    try {
      const response = await fetch("/api/ai/analyze-job-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription: jobDescription.trim() }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to analyze job description")
      }

      const result = await response.json()
      setJobSearchFilters(result)
      setHasStoredJobSearch(true)
      setActiveMode("jobSearch")

      localStorage.setItem("jobSearchFilters", JSON.stringify(result))
      localStorage.setItem("jobSearchFiltersDate", new Date().toISOString())

      setIsExpanded(true)
      setJobDescription("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze job description")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file")
      return
    }

    setIsAnalyzing(true)
    setError(null)

    try {
      const resumeText = await extractTextFromPDF(file)

      if (!resumeText || resumeText.trim().length < 100) {
        throw new Error("Unable to extract sufficient text from PDF. Please ensure your resume has selectable text.")
      }

      const response = await fetch("/api/ai/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to analyze resume")
      }

      const result = await response.json()
      setResumeAnalysis(result)
      setHasStoredResume(true)
      setActiveMode("resume")

      localStorage.setItem("resumeAnalysis", JSON.stringify(result))
      localStorage.setItem("resumeAnalysisDate", new Date().toISOString())

      setIsExpanded(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze resume")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const applyFiltersToSearch = (mode: "resume" | "jobSearch") => {
    const filters = mode === "resume" ? resumeAnalysis?.filters : jobSearchFilters?.filters
    if (!filters) return

    const params = new URLSearchParams()

    if (filters.skills.length > 0) {
      params.set("q", filters.skills.slice(0, 3).join(" "))
    }
    if (filters.experience) {
      params.set("minExperience", Math.max(0, filters.experience - 2).toString())
      params.set("maxExperience", (filters.experience + 2).toString())
    }
    if (filters.preferredLocations.length > 0) {
      params.set("location", filters.preferredLocations[0])
    }
    if (filters.preferredJobTypes.length > 0) {
      params.set("employmentType", filters.preferredJobTypes[0])
    }
    if (filters.salaryExpectation) {
      params.set("salaryMin", Math.floor(filters.salaryExpectation * 0.8).toString())
    }
    if (filters.remotePreference) {
      params.set("remote", "true")
    }

    params.set("page", "1")
    router.push(`/jobs?${params.toString()}`)

    setTimeout(() => {
      window.scrollTo({ top: 400, behavior: "smooth" })
    }, 100)
  }

  const clearAnalysis = (mode: "resume" | "jobSearch") => {
    if (mode === "resume") {
      setResumeAnalysis(null)
      setHasStoredResume(false)
      localStorage.removeItem("resumeAnalysis")
      localStorage.removeItem("resumeAnalysisDate")
      if (activeMode === "resume") {
        setActiveMode(null)
        setIsExpanded(false)
      }
    } else {
      setJobSearchFilters(null)
      setHasStoredJobSearch(false)
      localStorage.removeItem("jobSearchFilters")
      localStorage.removeItem("jobSearchFiltersDate")
      if (activeMode === "jobSearch") {
        setActiveMode(null)
        setIsExpanded(false)
      }
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFileUpload({ target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>)
    }
  }

  const showingResume = activeMode === "resume" && resumeAnalysis
  const showingJobSearch = activeMode === "jobSearch" && jobSearchFilters

  return (
    <div
      id="ai-match-studio"
      className="studio-card mb-8 overflow-hidden bg-card/90 w-full min-w-0 scroll-mt-24"
    >
      {/* Anchor targets for footer and external navigation with sticky header offset */}
      <span id="ai-matcher" className="relative -top-24 block invisible" />
      <span id="resume-analyzer" className="relative -top-24 block invisible" />
      <span id="resume-ats" className="relative -top-24 block invisible" />

      <div className="p-4 sm:p-6 md:p-7">
        {/* Top Header */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border/70 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold tracking-widest text-primary uppercase">
                  [ AI Match Studio ]
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <h2 className="font-heading text-base sm:text-xl font-bold tracking-tight text-foreground truncate">
                Resume & Role Match Terminal
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {hasStoredResume && (
              <Badge variant="secondary" className="font-mono text-xs gap-1.5 border border-primary/20 bg-primary/5 text-primary">
                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                Resume Indexed
              </Badge>
            )}
            {hasStoredJobSearch && (
              <Badge variant="outline" className="font-mono text-xs gap-1.5 border-border bg-muted/40">
                <Filter className="h-3 w-3 text-primary" />
                Target Query Ready
              </Badge>
            )}
          </div>
        </div>

        {/* Cached Status Alert / Quick Actions */}
        {(hasStoredResume || hasStoredJobSearch) && !isExpanded && (
          <div className="mb-6 space-y-2.5">
            {hasStoredResume && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-3 sm:p-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="h-4 w-4 text-primary shrink-0" />
                  <div className="truncate">
                    <span className="font-sans text-sm font-semibold text-foreground">Resume Analysis Cached</span>
                    <span className="ml-2 font-mono text-xs text-muted-foreground">Score: {resumeAnalysis?.resumeScore ?? "--"}/100</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setActiveMode("resume")
                      setIsExpanded(true)
                    }}
                    className="h-8 font-mono text-xs border-border"
                  >
                    Inspect
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => applyFiltersToSearch("resume")} 
                    className="h-8 font-mono text-xs bg-primary text-white hover:bg-primary/95"
                  >
                    Apply Filter Deck
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => clearAnalysis("resume")} 
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                    title="Clear cached analysis"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
            {hasStoredJobSearch && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-3 sm:p-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MessageSquare className="h-4 w-4 text-primary shrink-0" />
                  <div className="truncate">
                    <span className="font-sans text-sm font-semibold text-foreground">Custom Role Profile Ready</span>
                    <span className="ml-2 font-mono text-xs text-muted-foreground">({jobSearchFilters?.filters.skills.length ?? 0} skills)</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setActiveMode("jobSearch")
                      setIsExpanded(true)
                    }}
                    className="h-8 font-mono text-xs border-border"
                  >
                    Inspect
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => applyFiltersToSearch("jobSearch")} 
                    className="h-8 font-mono text-xs bg-primary text-white hover:bg-primary/95"
                  >
                    Apply Filter Deck
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => clearAnalysis("jobSearch")} 
                    className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                    title="Clear cached analysis"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Input Modes */}
        {!showingResume && !showingJobSearch ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 p-1 bg-muted/50 border border-border rounded-lg h-auto min-h-11">
              <TabsTrigger 
                value="upload" 
                className="gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-wide data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-md truncate"
              >
                <Upload className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Upload <span className="hidden sm:inline">PDF</span> Resume</span>
              </TabsTrigger>
              <TabsTrigger 
                value="describe" 
                className="gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 font-mono text-[11px] sm:text-xs uppercase tracking-wide data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm rounded-md truncate"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Describe <span className="hidden sm:inline">Target</span> Role</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="mt-4">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative flex flex-col items-center justify-center gap-3.5 rounded-xl border border-dashed p-5 py-7 sm:p-8 md:p-10 text-center transition-all ${
                  isDragging 
                    ? "border-primary bg-primary/5 ring-4 ring-primary/10" 
                    : "border-border/80 bg-background/50 hover:border-primary/50 hover:bg-muted/30"
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <Upload className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-heading text-sm sm:text-base font-bold text-foreground">
                    Drop your PDF resume or click to browse
                  </p>
                  <p className="font-mono text-[10px] sm:text-xs text-muted-foreground mt-1 max-w-xs sm:max-w-none">
                    PDF ONLY // EXTRACTS SKILLS, GAP AUDIT & SALARY PROJECTION
                  </p>
                </div>
                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  disabled={isAnalyzing}
                  className="hidden"
                />
                <Button
                  disabled={isAnalyzing}
                  className="mt-2 h-10 px-5 sm:px-6 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm w-full sm:w-auto"
                  onClick={() => document.getElementById("resume-upload")?.click()}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Parsing Document...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4 mr-2" />
                      Select PDF File
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="describe" className="mt-4">
              <div className="space-y-4">
                <div className="rounded-xl border border-border bg-background/50 p-5">
                  <div className="mb-3 flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MessageSquare className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-foreground">Natural Language Job Specification</p>
                      <p className="font-sans text-xs text-muted-foreground">
                        State your preferred tech stack, seniority, location preference, and target compensation.
                      </p>
                    </div>
                  </div>
                  <Textarea
                    placeholder="Example: Senior Frontend Engineer with 4+ years in Next.js, TypeScript, and Tailwind. Looking for remote or Bangalore hybrid roles with a target monthly salary of 1.2 to 1.8 Lakhs..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    disabled={isAnalyzing}
                    rows={5}
                    className="resize-none font-sans text-sm border-border bg-card focus-visible:ring-1 focus-visible:ring-primary"
                  />
                  <div className="mt-2 flex items-center justify-between text-xs font-mono text-muted-foreground">
                    <span>MINIMUM 50 CHARS</span>
                    <span>{jobDescription.length} CHARS</span>
                  </div>
                </div>
                <Button
                  onClick={handleTextAnalysis}
                  disabled={isAnalyzing || jobDescription.trim().length < 50}
                  className="w-full h-11 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm border-0"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Extracting Specifications...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Extract Filters & Match Jobs
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          /* Analysis Inspection Deck */
          <div className="space-y-5">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-lg border border-border bg-muted/30">
              <div className="flex flex-wrap items-center gap-2">
                <Button 
                  onClick={() => applyFiltersToSearch(activeMode!)} 
                  className="h-9 px-3.5 sm:px-4 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm flex-1 sm:flex-none"
                >
                  <Target className="h-3.5 w-3.5 mr-1.5" />
                  Apply Filter Deck
                </Button>
                <Button 
                  onClick={() => setIsExpanded(!isExpanded)} 
                  variant="outline" 
                  className="h-9 px-3 font-mono text-xs border-border flex-1 sm:flex-none"
                >
                  {isExpanded ? <ChevronUp className="h-3.5 w-3.5 mr-1" /> : <ChevronDown className="h-3.5 w-3.5 mr-1" />}
                  {isExpanded ? "Collapse" : "Expand"}
                </Button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 pt-1 sm:pt-0 border-t sm:border-t-0 border-border/60">
                <Button
                  onClick={() => {
                    setActiveMode(null)
                    setIsExpanded(false)
                  }}
                  variant="outline"
                  className="h-9 px-3 font-mono text-xs border-border flex-1 sm:flex-none"
                >
                  <Sparkles className="h-3.5 w-3.5 mr-1" />
                  New Query
                </Button>
                <Button 
                  onClick={() => clearAnalysis(activeMode!)} 
                  variant="ghost" 
                  className="h-9 px-2.5 font-mono text-xs text-muted-foreground hover:text-destructive"
                  title="Remove this analysis"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Resume Breakdown */}
            {isExpanded && showingResume && (
              <div className="space-y-6 rounded-xl border border-border bg-background/80 p-4 sm:p-6">
                {/* Score Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-5">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Audit Metric</span>
                    <h3 className="font-heading text-lg font-bold text-foreground">ATS Readiness Score</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <span className={`font-mono text-3xl font-black ${getScoreColor(resumeAnalysis.resumeScore)}`}>
                        {resumeAnalysis.resumeScore}
                      </span>
                      <span className="font-mono text-sm text-muted-foreground"> / 100</span>
                    </div>
                  </div>
                </div>

                <Progress value={resumeAnalysis.resumeScore} className="h-2 bg-muted" />

                {/* Grid for Strengths & Gaps */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full min-w-0">
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <h4 className="font-heading text-sm font-bold text-foreground uppercase tracking-wide">Key Strengths</h4>
                    </div>
                    <ul className="space-y-2">
                      {resumeAnalysis.strengths.map((strength, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-foreground/90 leading-relaxed">
                          <span className="font-mono text-emerald-600 font-bold shrink-0">✓</span>
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                      <h4 className="font-heading text-sm font-bold text-foreground uppercase tracking-wide">Areas For Improvement</h4>
                    </div>
                    <ul className="space-y-2">
                      {resumeAnalysis.weaknesses.map((weakness, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-foreground/90 leading-relaxed">
                          <span className="font-mono text-amber-600 font-bold shrink-0">!</span>
                          <span>{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Skill Gaps & Certifications */}
                {resumeAnalysis.skillGaps.length > 0 && (
                  <div className="w-full min-w-0">
                    <div className="mb-2.5 flex items-center gap-2">
                      <Target className="h-4 w-4 text-primary shrink-0" />
                      <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Recommended Skill Additions
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5 w-full min-w-0">
                      {resumeAnalysis.skillGaps.map((skillGap, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="h-auto max-w-full items-start whitespace-normal break-words [overflow-wrap:anywhere] text-left font-mono text-xs leading-relaxed py-1 px-2.5 border-primary/20 bg-primary/5 text-primary"
                        >
                          <span className="shrink-0 font-bold select-none mr-1.5 leading-relaxed">+</span>
                          <span className="min-w-0 break-words [overflow-wrap:anywhere]">{skillGap}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommended Certifications */}
                {resumeAnalysis.certificationRecommendations && resumeAnalysis.certificationRecommendations.length > 0 && (
                  <div className="w-full min-w-0">
                    <div className="mb-2.5 flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary shrink-0" />
                      <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Recommended Certifications
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5 w-full min-w-0">
                      {resumeAnalysis.certificationRecommendations.map((cert, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="h-auto max-w-full items-start whitespace-normal break-words [overflow-wrap:anywhere] text-left font-mono text-xs leading-relaxed py-1 px-2.5 border-primary/20 bg-primary/5 text-primary"
                        >
                          <span className="shrink-0 font-bold select-none mr-1.5 leading-relaxed">+</span>
                          <span className="min-w-0 break-words [overflow-wrap:anywhere]">{cert}</span>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Strategic Career Advice */}
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                        Editorial Career Directive
                      </span>
                      <p className="mt-1 text-xs text-foreground/90 leading-relaxed">
                        {resumeAnalysis.careerAdvice}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Extracted Profile Ribbon */}
                <div className="border-t border-border pt-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Indexed Attributes</span>
                  <div className="mt-3 grid gap-2.5 sm:gap-3 grid-cols-1 sm:grid-cols-3 w-full min-w-0">
                    <div className="rounded-md border border-border bg-card p-3">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground">Experience</p>
                      <p className="font-heading text-base font-bold text-foreground mt-0.5">{resumeAnalysis.profile.experience} years</p>
                    </div>
                    <div 
                      className="rounded-md border border-border bg-card p-3"
                      title={resumeAnalysis.filters.salaryExpectation ? `₹${resumeAnalysis.filters.salaryExpectation.toLocaleString()} / month` : undefined}
                    >
                      <p className="font-mono text-[11px] uppercase text-muted-foreground">Target Salary</p>
                      <p className="font-heading text-base font-bold text-foreground mt-0.5">
                        {resumeAnalysis.filters.salaryExpectation 
                          ? `₹${formatCompactNumber(resumeAnalysis.filters.salaryExpectation)}/mo` 
                          : "Not specified"}
                      </p>
                    </div>
                    <div className="rounded-md border border-border bg-card p-3 sm:col-span-1">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground">Core Skills</p>
                      <p className="font-mono text-xs text-foreground truncate mt-0.5">
                        {resumeAnalysis.filters.skills.slice(0, 4).join(", ") || "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Job Search Breakdown */}
            {isExpanded && showingJobSearch && (
              <div className="space-y-5 rounded-xl border border-border bg-background/80 p-4 sm:p-6">
                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 flex items-center gap-3">
                  <Filter className="h-4 w-4 text-primary shrink-0" />
                  <p className="text-xs text-foreground/90 leading-relaxed">
                    <strong className="font-semibold text-primary">Extracted Filters:</strong> The studio matched key specifications from your input. Click "Apply Filter Deck" to find live matching opportunities.
                  </p>
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Parsed Parameters</span>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full min-w-0">
                    <div className="rounded-md border border-border bg-card p-3">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground">Experience Level</p>
                      <p className="font-heading text-base font-bold text-foreground mt-0.5">
                        {jobSearchFilters.filters.experience} years
                      </p>
                    </div>
                    <div 
                      className="rounded-md border border-border bg-card p-3"
                      title={jobSearchFilters.filters.salaryExpectation ? `₹${jobSearchFilters.filters.salaryExpectation.toLocaleString()} / month` : undefined}
                    >
                      <p className="font-mono text-[11px] uppercase text-muted-foreground">Target Monthly Salary</p>
                      <p className="font-heading text-base font-bold text-foreground mt-0.5">
                        {jobSearchFilters.filters.salaryExpectation 
                          ? `₹${formatCompactNumber(jobSearchFilters.filters.salaryExpectation)}/mo` 
                          : "Not specified"}
                      </p>
                    </div>
                    {jobSearchFilters.filters.preferredLocations.length > 0 && (
                      <div className="rounded-md border border-border bg-card p-3">
                        <p className="font-mono text-[11px] uppercase text-muted-foreground">Locations</p>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {jobSearchFilters.filters.preferredLocations.map((loc, idx) => (
                            <Badge key={idx} variant="outline" className="font-mono text-xs">
                              {loc}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {jobSearchFilters.filters.preferredJobTypes.length > 0 && (
                      <div className="rounded-md border border-border bg-card p-3">
                        <p className="font-mono text-[11px] uppercase text-muted-foreground">Employment Type</p>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {jobSearchFilters.filters.preferredJobTypes.map((type, idx) => (
                            <Badge key={idx} variant="outline" className="font-mono text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="rounded-md border border-border bg-card p-3 sm:col-span-2">
                      <p className="font-mono text-[11px] uppercase text-muted-foreground">Target Skills</p>
                      <div className="flex flex-wrap gap-1 mt-1.5 w-full min-w-0">
                        {jobSearchFilters.filters.skills.map((skill, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="h-auto max-w-full items-start whitespace-normal break-words [overflow-wrap:anywhere] text-left font-mono text-xs leading-relaxed py-0.5 px-2 border-primary/20 bg-primary/5 text-primary"
                          >
                            <span className="min-w-0 break-words [overflow-wrap:anywhere]">{skill}</span>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="mt-4 font-sans text-xs">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="ml-2">{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  )
}

