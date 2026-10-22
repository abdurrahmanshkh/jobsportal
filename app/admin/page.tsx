"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JobTable } from "@/components/admin/job-table"
import { JobForm } from "@/components/admin/job-form"
import { Button } from "@/components/ui/button"
import { Plus, LogOut, Download, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import type { IJob } from "@/models/Job"

export default function AdminDashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [jobs, setJobs] = useState<IJob[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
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

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground">Job Management Dashboard</h1>
              {mounted && adminName && <p className="text-muted-foreground">Welcome back, {adminName}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="default" onClick={fetchJobs} className="hover:scale-[1.02] transition-transform">
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <Button variant="outline" size="default" onClick={handleExportCSV} className="hover:scale-[1.02] transition-transform">
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </Button>
              <Button
                size="default"
                onClick={() => {
                  setEditingJob(null)
                  setIsFormOpen(true)
                }}
                className="bg-gradient-to-r from-primary to-secondary text-white border-0 hover:opacity-90 hover:scale-[1.02] transition-all"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Job
              </Button>
              <Button variant="destructive" size="default" onClick={handleLogout} className="hover:scale-[1.02] transition-transform">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : (
            <JobTable jobs={jobs} onEdit={handleEdit} onRefresh={fetchJobs} />
          )}

          <JobForm job={editingJob} open={isFormOpen} onClose={handleFormClose} onSuccess={fetchJobs} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
