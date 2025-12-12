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
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { extractTextFromPDF } from "@/lib/pdf-extractor"

interface ResumeAnalysis {
  filters: {
    skills: string[]
    experience: number
    preferredLocations: string[]
    preferredJobTypes: string[]
    industryPreferences: string[]
    salaryExpectation: number
  }
  analysis: {
    overallScore: number
    strengths: string[]
    weaknesses: string[]
    missingElements: string[]
  }
  recommendations: {
    immediateImprovements: string[]
    skillGaps: string[]
    certifications: string[]
    careerAdvice: string
  }
}

export function ResumeAnalyzer() {
  const router = useRouter()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [hasStoredAnalysis, setHasStoredAnalysis] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  // Check for stored analysis on mount
  useEffect(() => {
    const stored = localStorage.getItem("resumeAnalysis")
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setAnalysis(parsed)
        setHasStoredAnalysis(true)
      } catch (e) {
        console.error("Failed to parse stored analysis:", e)
      }
    }
  }, [])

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
      // Extract text from PDF
      const resumeText = await extractTextFromPDF(file)

      if (!resumeText || resumeText.trim().length < 100) {
        throw new Error("Unable to extract sufficient text from PDF. Please ensure your resume has selectable text.")
      }

      // Send to AI for analysis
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
      setAnalysis(result)
      setHasStoredAnalysis(true)

      // Save to localStorage
      localStorage.setItem("resumeAnalysis", JSON.stringify(result))
      localStorage.setItem("resumeAnalysisDate", new Date().toISOString())

      // Auto-expand to show results
      setIsExpanded(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze resume")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0]
    if (!file) return

    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file")
      return
    }

    const input = document.getElementById("resume-upload") as HTMLInputElement
    if (input) {
      const dataTransfer = new DataTransfer()
      dataTransfer.items.add(file)
      input.files = dataTransfer.files
      input.dispatchEvent(new Event("change", { bubbles: true }))
    }
  }

  const applyFiltersToSearch = () => {
    if (!analysis) return

    const params = new URLSearchParams()
    const { filters } = analysis

    // Apply extracted filters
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

    params.set("page", "1")
    router.push(`/jobs?${params.toString()}`)

    // Scroll to results
    setTimeout(() => {
      window.scrollTo({ top: 400, behavior: "smooth" })
    }, 100)
  }

  const clearAnalysis = () => {
    setAnalysis(null)
    setHasStoredAnalysis(false)
    setIsExpanded(false)
    localStorage.removeItem("resumeAnalysis")
    localStorage.removeItem("resumeAnalysisDate")
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <Card className="mb-8 overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background">
      <div className="p-6">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-primary/10 p-2">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">AI Resume Analyzer</h2>
              <p className="text-sm text-muted-foreground">
                Upload your resume for personalized job matches and career recommendations
              </p>
            </div>
          </div>
          {hasStoredAnalysis && !isExpanded && (
            <Badge variant="secondary" className="gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Analyzed
            </Badge>
          )}
        </div>

        {/* Upload Section */}
        {!analysis ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex flex-col items-center gap-4 rounded-lg border-2 border-dashed bg-muted/30 p-8 text-center transition-colors ${
              isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25"
            }`}
          >
            <div className="rounded-full bg-primary/10 p-3">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="mb-1 font-medium">Upload Your Resume (PDF only)</p>
              <p className="text-sm text-muted-foreground">
                Drag and drop or click to upload • Our AI will analyze your profile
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
              className="gap-2"
              onClick={() => document.getElementById("resume-upload")?.click()}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing Resume...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  Choose File
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={applyFiltersToSearch} size="lg" className="gap-2">
                <Target className="h-4 w-4" />
                Apply AI Filters to Search
              </Button>
              <Button onClick={() => setIsExpanded(!isExpanded)} variant="outline" size="lg" className="gap-2">
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                {isExpanded ? "Hide" : "View"} Full Analysis
              </Button>
              <Button onClick={clearAnalysis} variant="ghost" size="lg" className="gap-2">
                <X className="h-4 w-4" />
                Remove
              </Button>
            </div>

            {/* Expanded Analysis */}
            {isExpanded && (
              <div className="space-y-6 rounded-lg border bg-card p-6">
                {/* Overall Score */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold">Resume Quality Score</h3>
                    <span className={`text-2xl font-bold ${getScoreColor(analysis.analysis.overallScore)}`}>
                      {analysis.analysis.overallScore}/100
                    </span>
                  </div>
                  <Progress value={analysis.analysis.overallScore} className="h-2" />
                </div>

                {/* Strengths */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold">Strengths</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysis.analysis.strengths.map((strength, idx) => (
                      <li key={idx} className="flex gap-2 text-sm">
                        <span className="text-green-600">•</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    <h3 className="font-semibold">Areas for Improvement</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysis.analysis.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="flex gap-2 text-sm">
                        <span className="text-amber-600">•</span>
                        <span>{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Missing Elements */}
                {analysis.analysis.missingElements.length > 0 && (
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <h3 className="font-semibold">Critical Missing Elements</h3>
                    </div>
                    <ul className="space-y-2">
                      {analysis.analysis.missingElements.map((element, idx) => (
                        <li key={idx} className="flex gap-2 text-sm">
                          <span className="text-red-600">•</span>
                          <span>{element}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Immediate Improvements */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold">Immediate Actions</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysis.recommendations.immediateImprovements.map((improvement, idx) => (
                      <li key={idx} className="flex gap-2 text-sm">
                        <span className="text-blue-600">•</span>
                        <span>{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skill Gaps */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-600" />
                    <h3 className="font-semibold">Skills to Develop</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {analysis.recommendations.skillGaps.map((skill, idx) => (
                      <Badge key={idx} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Award className="h-5 w-5 text-orange-600" />
                    <h3 className="font-semibold">Recommended Certifications</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysis.recommendations.certifications.map((cert, idx) => (
                      <li key={idx} className="flex gap-2 text-sm">
                        <span className="text-orange-600">•</span>
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Career Advice */}
                <Alert>
                  <Sparkles className="h-4 w-4" />
                  <AlertDescription className="ml-2">
                    <strong>Strategic Career Advice:</strong> {analysis.recommendations.careerAdvice}
                  </AlertDescription>
                </Alert>

                {/* Extracted Filters Preview */}
                <div>
                  <h3 className="mb-3 font-semibold">Extracted Profile</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 text-xs text-muted-foreground">Experience</p>
                      <p className="text-sm font-medium">{analysis.filters.experience} years</p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs text-muted-foreground">Expected Salary</p>
                      <p className="text-sm font-medium">${analysis.filters.salaryExpectation.toLocaleString()}/year</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="mb-1 text-xs text-muted-foreground">Top Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {analysis.filters.skills.slice(0, 6).map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {skill}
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

        {/* Error Display */}
        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </Card>
  )
}
