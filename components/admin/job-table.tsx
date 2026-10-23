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
      <div className="studio-card flex flex-col items-center justify-center p-14 text-center">
        <p className="font-heading text-lg font-bold text-foreground">No positions indexed</p>
        <p className="font-mono text-xs text-muted-foreground mt-1">
          Create your first job posting using the &quot;Add Position&quot; button above.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="studio-card overflow-hidden w-full min-w-0 max-w-full">
        <div className="overflow-x-auto w-full min-w-0">
          <Table>
            <TableHeader className="bg-muted/40 border-b border-border">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Title</TableHead>
                <TableHead className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Company</TableHead>
                <TableHead className="hidden md:table-cell font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Location</TableHead>
                <TableHead className="hidden lg:table-cell font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Experience</TableHead>
                <TableHead className="hidden lg:table-cell font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Monthly Salary</TableHead>
                <TableHead className="hidden md:table-cell font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Agreement</TableHead>
                <TableHead className="hidden xl:table-cell font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Author</TableHead>
                <TableHead className="hidden xl:table-cell font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Indexed</TableHead>
                <TableHead className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">State</TableHead>
                <TableHead className="w-[70px] font-mono text-[11px] uppercase tracking-wider text-muted-foreground text-right">Ops</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job._id?.toString()} className="border-b border-border/60 hover:bg-muted/30 transition-colors">
                  <TableCell className="font-medium">
                    <a
                      href={`/jobs/${job.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading font-bold text-sm text-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      <span>{job.title}</span>
                      <ExternalLink className="h-3 w-3 text-muted-foreground shrink-0" />
                    </a>
                  </TableCell>
                  <TableCell className="font-sans text-sm text-muted-foreground font-medium">{job.company}</TableCell>
                  <TableCell className="hidden md:table-cell font-sans text-xs text-muted-foreground">{job.location}</TableCell>
                  <TableCell className="hidden lg:table-cell font-mono text-xs text-muted-foreground">{formatExperience(job.minExperience, job.maxExperience)}</TableCell>
                  <TableCell className="hidden lg:table-cell font-mono text-xs font-semibold text-foreground">{formatSalary(job.salary)}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-border bg-card text-foreground">
                      {job.employmentType}
                    </span>
                  </TableCell>
                  <TableCell className="hidden xl:table-cell font-mono text-xs text-muted-foreground">{job.postedBy?.name || "—"}</TableCell>
                  <TableCell className="hidden xl:table-cell font-mono text-xs text-muted-foreground">{formatDate(job.createdAt)}</TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        job.isActive 
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" 
                          : "border-border bg-muted/40 text-muted-foreground"
                      }`}
                    >
                      {job.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="border-border bg-card">
                        <DropdownMenuItem onClick={() => onEdit(job)} className="font-mono text-xs cursor-pointer">
                          <Pencil className="mr-2 h-3.5 w-3.5 text-primary" />
                          Edit Position
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive font-mono text-xs cursor-pointer" onClick={() => setDeleteJob(job)}>
                          <Trash2 className="mr-2 h-3.5 w-3.5" />
                          Delete Position
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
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
