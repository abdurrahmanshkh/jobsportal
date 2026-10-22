import Link from "next/link"
import { MapPin, Clock, Briefcase, Building2, DollarSign, ArrowUpRight } from "lucide-react"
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
    if (diffDays < 7) return `${diffDays}d ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`
    return posted.toLocaleDateString()
  }

  const salary = formatSalary()
  const companyInitial = (job.company || "C").charAt(0).toUpperCase()

  return (
    <Link href={`/jobs/${job.slug}`} className="block h-full group focus:outline-none min-w-0">
      <div className="studio-card h-full flex flex-col justify-between p-4 sm:p-5 md:p-6 transition-all duration-150 hover:border-primary/60 hover:shadow-md">
        <div className="space-y-4">
          {/* Card Top: Monogram + Company & Title + Remote Tag */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0 flex-1">
              {/* Architectural Company Monogram */}
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground font-heading font-black text-sm sm:text-base shadow-2xs group-hover:border-primary/40 group-hover:text-primary transition-colors">
                {companyInitial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground truncate">
                  {job.company}
                </p>
                <h3 className="font-heading font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1 mt-0.5 flex items-center gap-1">
                  <span className="truncate">{job.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-primary" />
                </h3>
              </div>
            </div>

            <Badge 
              variant="outline" 
              className={`shrink-0 font-mono text-[11px] uppercase tracking-wider border ${
                job.remote 
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" 
                  : "border-border bg-muted/40 text-muted-foreground"
              }`}
            >
              {job.remote ? "Remote" : "On-site"}
            </Badge>
          </div>

          {/* Monospace Metadata Ribbon */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-2.5 font-mono text-xs text-muted-foreground border-y border-border/60 py-2.5">
            <div className="flex items-center gap-1 min-w-0">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary/70" />
              <span className="truncate max-w-[130px] sm:max-w-[160px]">{job.location}</span>
            </div>
            <span className="text-border">•</span>
            <div className="flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 shrink-0 text-primary/70" />
              <span>{job.employmentType}</span>
            </div>
            {salary && (
              <div className="w-full sm:w-auto flex items-center gap-1 font-bold text-foreground pt-1 sm:pt-0 sm:border-l sm:border-border/60 sm:pl-2.5">
                <span className="truncate">{salary}</span>
              </div>
            )}
          </div>

          {/* Description snippet */}
          <p className="font-sans text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {truncateText(job.description.replace(/[#*_]/g, ""), 120)}
          </p>
        </div>

        {/* Card Footer: Skills & Post Date */}
        <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1 min-w-0">
            {job.skills.slice(0, 3).map((skill) => (
              <span 
                key={skill} 
                className="font-mono text-[11px] px-2 py-0.5 rounded border border-border/70 bg-muted/40 text-foreground/80 truncate max-w-[100px] sm:max-w-[120px]"
              >
                {skill}
              </span>
            ))}
            {job.skills.length > 3 && (
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-border/50 text-muted-foreground">
                +{job.skills.length - 3}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground shrink-0">
            <Clock className="h-3 w-3" />
            <span>{formatDate(job.createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

