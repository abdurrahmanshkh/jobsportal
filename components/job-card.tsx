import Link from "next/link"
import { MapPin, Clock, Briefcase, Building2, DollarSign } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { truncateText } from "@/lib/sanitize"
import type { IJob } from "@/models/Job"

interface JobCardProps {
  job: IJob
}

export function JobCard({ job }: JobCardProps) {
  const formatSalary = () => {
    if (!job.salary?.min && !job.salary?.max) return null
    const currency = job.salary.currency || "INR"
    if (job.salary.min && job.salary.max) {
      if (job.salary.min === job.salary.max) {
        return `${currency} ${job.salary.min.toLocaleString()}/mo`
      }
      return `${currency} ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}/mo`
    }
    if (job.salary.min) return `${currency} ${job.salary.min.toLocaleString()}+/mo`
    if (job.salary.max) return `Up to ${currency} ${job.salary.max.toLocaleString()}/mo`
    return null
  }

  const formatDate = (date: Date) => {
    const now = new Date()
    const posted = new Date(date)
    const diffDays = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24))

    if (diffDays === 0) return "Today"
    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    return posted.toLocaleDateString()
  }

  const salary = formatSalary()

  return (
    <Link href={`/jobs/${job.slug}`}>
      <Card className="group h-full bg-white border border-border shadow-[0_4px_12px_rgba(15,23,42,0.04)] transition-all hover:border-primary/50 hover:shadow-md hover:bg-slate-50 dark:hover:bg-slate-900/50 hover:-translate-y-0.5">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary line-clamp-1">{job.title}</h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Building2 className="h-4 w-4" />
                <span className="line-clamp-1">{job.company}</span>
              </div>
            </div>
            <Badge variant={job.remote ? "default" : "secondary"} className="shrink-0">
              {job.remote ? "Remote" : "On-site"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="h-4 w-4" />
              <span>{job.employmentType}</span>
            </div>
            {salary && (
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                <span>{salary}</span>
              </div>
            )}
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {truncateText(job.description.replace(/[#*_]/g, ""), 120)}
          </p>

          {job.skills.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {job.skills.slice(0, 4).map((skill) => (
                <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent text-xs font-medium">
                  {skill}
                </Badge>
              ))}
              {job.skills.length > 4 && (
                <Badge variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20 border-transparent text-xs font-medium">
                  +{job.skills.length - 4}
                </Badge>
              )}
            </div>
          )}

          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{formatDate(job.createdAt)}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
