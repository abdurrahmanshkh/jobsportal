import { JobCard } from "./job-card"
import type { IJob } from "@/models/Job"

interface JobListProps {
  jobs: IJob[]
}

export function JobList({ jobs }: JobListProps) {
  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 py-16">
        <p className="text-lg font-medium text-muted-foreground">No jobs found</p>
        <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job._id?.toString()} job={job} />
      ))}
    </div>
  )
}
