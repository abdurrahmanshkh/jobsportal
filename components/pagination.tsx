"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath?: string
}

export function Pagination({ currentPage, totalPages, basePath = "/jobs" }: PaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", page.toString())
    return `${basePath}?${params.toString()}`
  }

  const goToPage = (page: number) => {
    router.push(createPageUrl(page))
  }

  if (totalPages <= 1) return null

  const pages = []
  const maxVisiblePages = 5
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
  const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 pt-4 max-w-full">
      <Button 
        variant="outline" 
        size="icon" 
        onClick={() => goToPage(currentPage - 1)} 
        disabled={currentPage <= 1}
        className="h-9 w-9 border-border bg-card font-mono text-xs disabled:opacity-30"
        aria-label="Previous Page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {startPage > 1 && (
        <>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => goToPage(1)}
            className="h-9 w-9 p-0 font-mono text-xs border-border bg-card"
          >
            1
          </Button>
          {startPage > 2 && <span className="font-mono text-xs px-1 text-muted-foreground">..</span>}
        </>
      )}

      {pages.map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => goToPage(page)}
          className={`h-9 w-9 p-0 font-mono text-xs ${
            page === currentPage 
              ? "bg-primary text-white hover:bg-primary/95 shadow-2xs font-bold" 
              : "border-border bg-card text-foreground hover:bg-muted"
          }`}
        >
          {page}
        </Button>
      ))}

      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="font-mono text-xs px-1 text-muted-foreground">..</span>}
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => goToPage(totalPages)}
            className="h-9 w-9 p-0 font-mono text-xs border-border bg-card"
          >
            {totalPages}
          </Button>
        </>
      )}

      <Button
        variant="outline"
        size="icon"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="h-9 w-9 border-border bg-card font-mono text-xs disabled:opacity-30"
        aria-label="Next Page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}

