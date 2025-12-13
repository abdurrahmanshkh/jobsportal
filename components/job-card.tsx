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
    const currency = job.salary.currency || "USD"
    if (job.salary.min && job.salary.max) {
      return `${currency} ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}`
    }
    if (job.salary.min) return `${currency} ${job.salary.min.toLocaleString()}+`
    if (job.salary.max) return `Up to ${currency} ${job.salary.max.toLocaleString()}`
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
      <Card className="group h-full transition-all hover:border-primary/50 hover:shadow-md hover:bg-secondary/10 dark:hover:bg-secondary/20 hover:scale-[1.01] transition-transform">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground group-hover:text-primary line-clamp-1">{job.title}</h3>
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
                <Badge key={skill} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {job.skills.length > 4 && (
                <Badge variant="outline" className="text-xs">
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
