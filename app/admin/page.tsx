"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JobTable } from "@/components/admin/job-table"
import { JobForm } from "@/components/admin/job-form"
import { JobImportDialog } from "@/components/admin/job-import-dialog"
import { Button } from "@/components/ui/button"
import { Plus, LogOut, Download, RefreshCw, Braces } from "lucide-react"
import { toast } from "sonner"
import type { IJob } from "@/models/Job"

export default function AdminDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [jobs, setJobs] = useState<IJob[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isImportOpen, setIsImportOpen] = useState(false)
  const [editingJob, setEditingJob] = useState<IJob | null>(null)
  const [mounted, setMounted] = useState(false)
  const [adminName, setAdminName] = useState("")

  useEffect(() => {
    setMounted(true)
    setAdminName(localStorage.getItem("adminName") || "")

    const token = localStorage.getItem("adminToken")
    if (!token) {
      router.push("/admin/login")
      return
    }
    fetchJobs()
  }, [router])

  const fetchJobs = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem("adminToken")
      const res = await fetch("/api/admin/jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      const data = await res.json()
      if (res.ok) {
        setJobs(data.data || [])
      } else if (res.status === 401) {
        localStorage.removeItem("adminToken")
        router.push("/admin/login")
      }
    } catch {
      toast.error("Failed to fetch jobs")
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    localStorage.removeItem("adminName")
    localStorage.removeItem("adminPhone")
    toast.success("Logged out successfully")
    router.push("/admin/login")
  }

  const handleEdit = (job: IJob) => {
    setEditingJob(job)
    setIsFormOpen(true)
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setEditingJob(null)
  }

  const handleExportCSV = () => {
    const headers = [
      "Title",
      "Company",
      "Location",
      "Remote",
      "Employment Type",
      "Min Experience",
      "Max Experience",
      "Salary Min (Monthly)",
      "Salary Max (Monthly)",
      "Currency",
      "Description",
      "Requirements",
      "Skills",
      "Apply URL",
      "Posted By",
      "Status",
      "Created At",
    ]

    const rows = jobs.map((job) => [
      job.title,
      job.company,
      job.location,
      job.remote ? "Yes" : "No",
      job.employmentType,
      job.minExperience || "",
      job.maxExperience || "",
      job.salary?.min || "",
      job.salary?.max || "",
      job.salary?.currency || "INR",
      job.description.replace(/"/g, '""'),
      (job.requirements || []).join("; "),
      (job.skills || []).join("; "),
      job.applyUrl,
      job.postedBy?.name,
      job.isActive ? "Active" : "Inactive",
      new Date(job.createdAt).toISOString(),
    ])

    const csvContent = [headers.join(","), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = `hireable-jobs-${new Date().toISOString().split("T")[0]}.csv`
    link.click()
    toast.success("Jobs exported successfully!")
  }

  const activeCount = jobs.filter((j) => j.isActive).length
  const remoteCount = jobs.filter((j) => j.remote).length

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex-1 py-10 w-full min-w-0">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl w-full min-w-0">
          {/* Studio Admin Header */}
          <div className="mb-8 border-b border-border/80 pb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                [ ADMIN TELEMETRY // OPERATIONS ]
              </span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span className="font-mono text-xs text-muted-foreground uppercase">
                Console Active
              </span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Job Management Console
                </h1>
                {mounted && adminName && (
                  <p className="font-sans text-sm text-muted-foreground mt-1">
                    Authenticated session active for <span className="font-semibold text-foreground">{adminName}</span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <Button 
                  variant="outline" 
                  size="default" 
                  onClick={fetchJobs} 
                  className="h-10 font-mono text-xs uppercase tracking-wider border-border bg-card"
                >
                  <RefreshCw className="mr-2 h-3.5 w-3.5 text-primary" />
                  Sync
                </Button>
                <Button 
                  variant="outline" 
                  size="default" 
                  onClick={handleExportCSV} 
                  className="h-10 font-mono text-xs uppercase tracking-wider border-border bg-card"
                >
                  <Download className="mr-2 h-3.5 w-3.5" />
                  CSV Export
                </Button>
                <Button
                  variant="outline"
                  size="default"
                  onClick={() => setIsImportOpen(true)}
                  className="h-10 font-mono text-xs uppercase tracking-wider border-border bg-card"
                >
                  <Braces className="mr-2 h-3.5 w-3.5 text-primary" />
                  Import JSON
                </Button>
                <Button
                  size="default"
                  onClick={() => {
                    setEditingJob(null)
                    setIsFormOpen(true)
                  }}
                  className="h-10 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm border-0"
                >
                  <Plus className="mr-2 h-3.5 w-3.5" />
                  Add Position
                </Button>
                <Button 
                  variant="outline" 
                  size="default" 
                  onClick={handleLogout} 
                  className="h-10 font-mono text-xs uppercase tracking-wider border-destructive/30 text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="mr-2 h-3.5 w-3.5" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* KPI Telemetry Cards */}
          <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="studio-card p-5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Total Listings</span>
              <p className="font-heading text-3xl font-extrabold text-foreground mt-1">{jobs.length}</p>
              <p className="font-mono text-xs text-muted-foreground mt-1">Indexed in database</p>
            </div>
            <div className="studio-card p-5 border-emerald-500/20">
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Live & Published</span>
              <p className="font-heading text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{activeCount}</p>
              <p className="font-mono text-xs text-muted-foreground mt-1">Accepting active applications</p>
            </div>
            <div className="studio-card p-5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Remote Work Index</span>
              <p className="font-heading text-3xl font-extrabold text-primary mt-1">{remoteCount}</p>
              <p className="font-mono text-xs text-muted-foreground mt-1">Distributed location roles</p>
            </div>
          </div>

          {isLoading ? (
            <div className="studio-card flex items-center justify-center py-20">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : (
            <JobTable jobs={jobs} onEdit={handleEdit} onRefresh={fetchJobs} />
          )}

          <JobForm job={editingJob} open={isFormOpen} onClose={handleFormClose} onSuccess={fetchJobs} />
          <JobImportDialog open={isImportOpen} onClose={() => setIsImportOpen(false)} onSuccess={fetchJobs} />
        </div>
      </main>

      <Footer />
    </div>
  )
}

