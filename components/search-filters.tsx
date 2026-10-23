"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, X, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { formatCompactNumber } from "@/lib/salary"

const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Temporary"] as const

type FiltersState = {
  q: string
  location: string
  remote: boolean
  employmentType: string
  minExperience: string
  maxExperience: string
  salaryMin: string
}

export function SearchFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)

  const initialFilters = (): FiltersState => ({
    q: searchParams?.get("q") || "",
    location: searchParams?.get("location") || "",
    remote: searchParams?.get("remote") === "true",
    employmentType: searchParams?.get("employmentType") || "",
    minExperience: searchParams?.get("minExperience") || "",
    maxExperience: searchParams?.get("maxExperience") || "",
    salaryMin: searchParams?.get("salaryMin") || "",
  })

  const [filters, setFilters] = useState<FiltersState>(initialFilters)

  useEffect(() => {
    // Keep local filters in sync when URL changes (e.g., back/forward)
    setFilters(initialFilters())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams?.toString()])

  const pushFiltersToUrl = useCallback(
    (f: FiltersState) => {
      const params = new URLSearchParams()
      if (f.q) params.set("q", f.q)
      if (f.location) params.set("location", f.location)
      if (f.remote) params.set("remote", "true")
      if (f.employmentType) params.set("employmentType", f.employmentType)
      if (f.minExperience) params.set("minExperience", f.minExperience)
      if (f.maxExperience) params.set("maxExperience", f.maxExperience)
      if (f.salaryMin) params.set("salaryMin", f.salaryMin)
      params.set("page", "1")
      const query = params.toString()
      router.push(query ? `/jobs?${query}` : "/jobs")
    },
    [router],
  )

  const applyFilters = useCallback(() => {
    pushFiltersToUrl(filters)
    setIsOpen(false)
  }, [filters, pushFiltersToUrl])

  // Robust removeFilter — compute newFilters first, then set state and push URL
  const removeFilter = useCallback(
    (key: "location" | "remote" | "employmentType" | "experience" | "salaryMin" | "q") => {
      const newFilters: FiltersState = { ...filters }

      if (key === "remote") {
        newFilters.remote = false
      } else if (key === "experience") {
        newFilters.minExperience = ""
        newFilters.maxExperience = ""
      } else {
        // other keys are direct string fields
        // (employmentType uses empty string for "all")
        ;(newFilters as any)[key] = ""
      }

      setFilters(newFilters)
      pushFiltersToUrl(newFilters)
    },
    [filters, pushFiltersToUrl],
  )

  const clearFilters = useCallback(() => {
    const cleared: FiltersState = {
      q: "",
      location: "",
      remote: false,
      employmentType: "",
      minExperience: "",
      maxExperience: "",
      salaryMin: "",
    }
    setFilters(cleared)
    router.push("/jobs")
    setIsOpen(false)
  }, [router])

  const activeFilterCount = Object.entries(filters).filter(
    ([key, value]) => key !== "q" && !!value,
  ).length

  return (
    <div className="space-y-4">
      {/* Search and Filter Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search roles, tech stack, company names..."
            value={filters.q}
            onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="h-11 pl-10 pr-4 font-sans text-sm border-border bg-card shadow-2xs focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>

        {/* Location Input - visible on larger screens */}
        <div className="relative hidden w-full sm:block sm:w-52 lg:w-64">
          <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="City, region, or remote"
            value={filters.location}
            onChange={(e) => setFilters((p) => ({ ...p, location: e.target.value }))}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="h-11 pl-10 pr-4 font-sans text-sm border-border bg-card shadow-2xs focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={applyFilters}
            className="h-11 flex-1 sm:flex-none sm:px-6 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm"
          >
            <Search className="mr-2 h-4 w-4 sm:hidden" />
            Query Index
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="relative h-11 gap-2 border-border bg-card px-4 font-mono text-xs uppercase tracking-wider shadow-2xs hover:bg-muted"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount > 0 && (
                  <Badge
                    variant="default"
                    className="ml-1 h-5 min-w-5 rounded-full px-1.5 font-mono text-[10px] bg-primary text-white"
                  >
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>

            <SheetContent className="w-full sm:max-w-md px-5 border-l border-border bg-background">
              <SheetHeader className="pb-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-primary uppercase">[ FILTER DECK ]</span>
                </div>
                <SheetTitle className="font-heading text-xl font-bold tracking-tight text-foreground">
                  Refine Opportunities
                </SheetTitle>
              </SheetHeader>

              <div className="space-y-6 pt-5">
                {/* Location - shown in sheet for mobile */}
                <div className="space-y-2 sm:hidden">
                  <Label htmlFor="location-mobile" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Location
                  </Label>
                  <Input
                    id="location-mobile"
                    placeholder="City, State, or Country"
                    value={filters.location}
                    onChange={(e) => setFilters((p) => ({ ...p, location: e.target.value }))}
                    className="h-11 border-border font-sans text-sm"
                  />
                </div>

                {/* Remote Toggle */}
                <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="remote" className="font-heading text-sm font-bold text-foreground">
                      Remote First Roles
                    </Label>
                    <p className="font-mono text-xs text-muted-foreground">Filter to 100% remote listings</p>
                  </div>
                  <Switch
                    id="remote"
                    checked={filters.remote}
                    onCheckedChange={(checked) => setFilters((p) => ({ ...p, remote: checked }))}
                  />
                </div>

                {/* Employment Type */}
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Employment Agreement</Label>
                  <Select
                    value={filters.employmentType || "all"}
                    onValueChange={(value) =>
                      setFilters((p) => ({ ...p, employmentType: value === "all" ? "" : value }))
                    }
                  >
                    <SelectTrigger className="h-11 border-border bg-card font-sans text-sm">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Agreements</SelectItem>
                      {EMPLOYMENT_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Experience Range */}
                <div className="space-y-2">
                  <Label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Experience Range (Years)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="minExp" className="font-mono text-[11px] text-muted-foreground">
                        Minimum
                      </Label>
                      <Input
                        id="minExp"
                        type="number"
                        min={0}
                        placeholder="0"
                        value={filters.minExperience}
                        onChange={(e) => setFilters((p) => ({ ...p, minExperience: e.target.value }))}
                        className="h-11 border-border bg-card font-mono text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="maxExp" className="font-mono text-[11px] text-muted-foreground">
                        Maximum
                      </Label>
                      <Input
                        id="maxExp"
                        type="number"
                        min={0}
                        placeholder="10+"
                        value={filters.maxExperience}
                        onChange={(e) => setFilters((p) => ({ ...p, maxExperience: e.target.value }))}
                        className="h-11 border-border bg-card font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Minimum Monthly Salary */}
                <div className="space-y-2">
                  <Label htmlFor="salaryMin" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Target Monthly Compensation (INR)
                  </Label>
                  <Input
                    id="salaryMin"
                    type="number"
                    min={0}
                    placeholder="e.g. 50000"
                    value={filters.salaryMin}
                    onChange={(e) => setFilters((p) => ({ ...p, salaryMin: e.target.value }))}
                    className="h-11 border-border bg-card font-mono text-sm"
                  />
                  <p className="font-mono text-[11px] text-muted-foreground">
                    Standard monthly compensation index
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button onClick={applyFilters} className="h-11 flex-1 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95">
                    Apply Deck
                  </Button>
                  <Button variant="outline" onClick={clearFilters} className="h-11 gap-1.5 font-mono text-xs uppercase tracking-wider border-border">
                    <X className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Active:</span>

          {filters.location && (
            <Badge variant="outline" className="font-mono text-xs gap-1.5 border-border bg-card text-foreground px-2.5 py-1">
              <MapPin className="h-3 w-3 text-primary" />
              <span>{filters.location}</span>
              <button
                type="button"
                aria-label="Remove location filter"
                onClick={(e) => {
                  e.stopPropagation()
                  removeFilter("location")
                }}
                className="ml-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.remote && (
            <Badge variant="outline" className="font-mono text-xs gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-1">
              <span>Remote Only</span>
              <button
                type="button"
                aria-label="Remove remote filter"
                onClick={(e) => {
                  e.stopPropagation()
                  removeFilter("remote")
                }}
                className="ml-1 text-emerald-700 dark:text-emerald-400 hover:opacity-75"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.employmentType && (
            <Badge variant="outline" className="font-mono text-xs gap-1.5 border-border bg-card text-foreground px-2.5 py-1">
              <span>{filters.employmentType}</span>
              <button
                type="button"
                aria-label="Remove employment type filter"
                onClick={(e) => {
                  e.stopPropagation()
                  removeFilter("employmentType")
                }}
                className="ml-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {(filters.minExperience || filters.maxExperience) && (
            <Badge variant="outline" className="font-mono text-xs gap-1.5 border-border bg-card text-foreground px-2.5 py-1">
              <span>
                {filters.minExperience || "0"} - {filters.maxExperience || "10+"} yrs exp
              </span>
              <button
                type="button"
                aria-label="Remove experience filter"
                onClick={(e) => {
                  e.stopPropagation()
                  removeFilter("experience")
                }}
                className="ml-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.salaryMin && (
            <Badge 
              variant="outline" 
              className="font-mono text-xs gap-1.5 border-border bg-card text-foreground px-2.5 py-1"
              title={`₹${Number.parseInt(filters.salaryMin, 10).toLocaleString("en-IN")}+ / month`}
            >
              <span>
                ₹{formatCompactNumber(Number.parseInt(filters.salaryMin, 10))}+/mo
              </span>
              <button
                type="button"
                aria-label="Remove salary filter"
                onClick={(e) => {
                  e.stopPropagation()
                  removeFilter("salaryMin")
                }}
                className="ml-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-7 px-2 font-mono text-xs text-muted-foreground hover:text-destructive"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}

