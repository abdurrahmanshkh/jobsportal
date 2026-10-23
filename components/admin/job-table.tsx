"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import { Pencil, Trash2, ExternalLink } from "lucide-react"
import { formatSalaryDisplay, formatSalaryTooltip } from "@/lib/salary"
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

  const formatSalary = (salary?: { min?: number | null; max?: number | null; currency?: string }) => {
    return formatSalaryDisplay(salary, { compact: true, period: "mo" }) || "Not specified"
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
                <TableHead className="py-3 pl-4 sm:pl-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Position & Company</TableHead>
                <TableHead className="hidden sm:table-cell py-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Location</TableHead>
                <TableHead className="hidden md:table-cell py-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Monthly Pay</TableHead>
                <TableHead className="py-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Status</TableHead>
                <TableHead className="py-3 pr-4 sm:pr-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job._id?.toString()} className="border-b border-border/60 hover:bg-muted/30 transition-colors">
                  {/* Position & Company */}
                  <TableCell className="py-3.5 pl-4 sm:pl-6">
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <a
                        href={`/jobs/${job.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-heading font-bold text-sm text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
                      >
                        <span className="truncate">{job.title}</span>
                        <ExternalLink className="h-3 w-3 text-muted-foreground shrink-0" />
                      </a>
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-muted-foreground font-sans">
                        <span className="font-medium text-foreground/80 truncate max-w-[180px]">{job.company}</span>
                        {job.employmentType && (
                          <>
                            <span className="text-border">•</span>
                            <span className="font-mono text-[11px]">{job.employmentType}</span>
                          </>
                        )}
                        <span className="sm:hidden text-border">•</span>
                        <span className="sm:hidden font-mono text-[11px] text-muted-foreground/90 truncate max-w-[140px]">{job.location}</span>
                      </div>
                    </div>
                  </TableCell>

                  {/* Location & Remote */}
                  <TableCell className="hidden sm:table-cell py-3.5">
                    <div className="flex items-center gap-1.5 min-w-0 font-sans text-xs text-muted-foreground">
                      <span className="truncate max-w-[150px]">{job.location}</span>
                      {job.remote && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold shrink-0">
                          Remote
                        </span>
                      )}
                    </div>
                  </TableCell>

                  {/* Monthly Pay */}
                  <TableCell 
                    className="hidden md:table-cell py-3.5 font-mono text-xs font-semibold text-foreground whitespace-nowrap"
                    title={formatSalaryTooltip(job.salary)}
                  >
                    {formatSalary(job.salary)}
                  </TableCell>

                  {/* Status */}
                  <TableCell className="py-3.5">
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

                  {/* Direct Actions: Edit & Delete */}
                  <TableCell className="py-3.5 pr-4 sm:pr-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(job)}
                        className="h-8 px-2.5 font-mono text-xs border-border bg-card text-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-colors shadow-2xs"
                        title="Edit Position"
                        aria-label={`Edit ${job.title}`}
                      >
                        <Pencil className="mr-1 h-3.5 w-3.5 text-primary" />
                        <span>Edit</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteJob(job)}
                        className="h-8 px-2.5 font-mono text-xs border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive/50 transition-colors shadow-2xs"
                        title="Delete Position"
                        aria-label={`Delete ${job.title}`}
                      >
                        <Trash2 className="mr-1 h-3.5 w-3.5" />
                        <span>Delete</span>
                      </Button>
                    </div>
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
