import { SearchX } from "lucide-react"
import { JobCard } from "./job-card"
import type { IJob } from "@/models/Job"

interface JobListProps {
  jobs: IJob[]
}

export function JobList({ jobs }: JobListProps) {
  if (jobs.length === 0) {
    return (
      <div className="studio-card flex flex-col items-center justify-center rounded-xl p-12 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted border border-border text-muted-foreground mb-4">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">No matching roles found</h3>
        <p className="font-mono text-xs text-muted-foreground mt-1 max-w-sm">
          No positions currently match this exact filter criteria. Try expanding your search radius, resetting experience, or clearing keywords.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full min-w-0">
      {jobs.map((job) => (
        <JobCard key={job._id?.toString()} job={job} />
      ))}
    </div>
  )
}

