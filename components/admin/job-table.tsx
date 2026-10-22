"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"
import { MoreHorizontal, Pencil, Trash2, ExternalLink } from "lucide-react"
import type { IJob } from "@/models/Job"

interface JobTableProps {
  jobs: IJob[]
  onEdit: (job: IJob) => void
  onRefresh: () => void
}

export function JobTable({ jobs, onEdit, onRefresh }: JobTableProps) {
  const router = useRouter()
  const [deleteJob, setDeleteJob] = useState<IJob | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!deleteJob) return

    setIsDeleting(true)
    const token = localStorage.getItem("adminToken")

    try {
      const res = await fetch(`/api/admin/jobs/${deleteJob._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (res.ok) {
        toast.success("Job deleted successfully!")
        onRefresh()
        router.refresh()
      } else {
        const data = await res.json()
        toast.error(data.error || "Failed to delete job")
      }
    } catch {
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsDeleting(false)
      setDeleteJob(null)
    }
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatExperience = (min?: number | null, max?: number | null) => {
    if (min !== undefined && min !== null && max !== undefined && max !== null) return `${min}-${max} yrs`
    if (min !== undefined && min !== null) return `${min}+ yrs`
    if (max !== undefined && max !== null) return `Up to ${max} yrs`
    return "Not specified"
  }

  const formatSalary = (salary?: { min?: number | null; max?: number | null; currency?: string }) => {
    if (!salary) return "Not specified"
    const currency = salary.currency || "₹"
    if (salary.min && salary.max) {
      if (salary.min === salary.max) {
        return `${currency}${salary.min.toLocaleString()}/mo`
      }
      return `${currency}${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}/mo`
    }
    if (salary.min) return `${currency}${salary.min.toLocaleString()}+/mo`
    if (salary.max) return `Up to ${currency}${salary.max.toLocaleString()}/mo`
    return "Not specified"
  }

  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-primary/20 bg-primary/5 py-16 shadow-sm">
        <p className="font-heading text-lg font-semibold text-primary">No jobs found</p>
        <p className="text-sm text-muted-foreground mt-1">Create your first job posting to get started</p>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-xl border border-border bg-white shadow-[0_4px_12px_rgba(15,23,42,0.04)] overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow>
              <TableHead className="font-semibold tracking-wide text-slate-600">Title</TableHead>
              <TableHead className="font-semibold tracking-wide text-slate-600">Company</TableHead>
              <TableHead className="hidden md:table-cell font-semibold tracking-wide text-slate-600">Location</TableHead>
              <TableHead className="hidden lg:table-cell font-semibold tracking-wide text-slate-600">Experience</TableHead>
              <TableHead className="hidden lg:table-cell font-semibold tracking-wide text-slate-600">Salary (Monthly)</TableHead>
              <TableHead className="hidden md:table-cell font-semibold tracking-wide text-slate-600">Type</TableHead>
              <TableHead className="hidden xl:table-cell font-semibold tracking-wide text-slate-600">Posted By</TableHead>
              <TableHead className="hidden xl:table-cell font-semibold tracking-wide text-slate-600">Date</TableHead>
              <TableHead className="font-semibold tracking-wide text-slate-600">Status</TableHead>
              <TableHead className="w-[70px] font-semibold tracking-wide text-slate-600">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job._id?.toString()}>
                <TableCell className="font-medium">
                  <a
                    href={`/jobs/${job.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:underline"
                  >
                    {job.title}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </TableCell>
                <TableCell>{job.company}</TableCell>
                <TableCell className="hidden md:table-cell">{job.location}</TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">{formatExperience(job.minExperience, job.maxExperience)}</TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">{formatSalary(job.salary)}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent font-medium">{job.employmentType}</Badge>
                </TableCell>
                <TableCell className="hidden xl:table-cell">{job.postedBy?.name}</TableCell>
                <TableCell className="hidden xl:table-cell">{formatDate(job.createdAt)}</TableCell>
                <TableCell>
                  <Badge variant={job.isActive ? "secondary" : "secondary"} className={job.isActive ? "bg-green-500/10 text-green-600 hover:bg-green-500/20 border-transparent" : "bg-slate-500/10 text-slate-600 hover:bg-slate-500/20 border-transparent"}>{job.isActive ? "Active" : "Inactive"}</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(job)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => setDeleteJob(job)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AlertDialog open={!!deleteJob} onOpenChange={() => setDeleteJob(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the job posting for &quot;{deleteJob?.title}&quot; at {deleteJob?.company}.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
