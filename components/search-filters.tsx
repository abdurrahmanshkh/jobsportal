"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, X, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract", "Internship", "Temporary"]

export function SearchFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)

  const [filters, setFilters] = useState({
    q: searchParams.get("q") || "",
    location: searchParams.get("location") || "",
    remote: searchParams.get("remote") === "true",
    employmentType: searchParams.get("employmentType") || "",
    minExperience: searchParams.get("minExperience") || "",
    maxExperience: searchParams.get("maxExperience") || "",
    salaryMin: searchParams.get("salaryMin") || "",
  })

  useEffect(() => {
    setFilters({
      q: searchParams.get("q") || "",
      location: searchParams.get("location") || "",
      remote: searchParams.get("remote") === "true",
      employmentType: searchParams.get("employmentType") || "",
      minExperience: searchParams.get("minExperience") || "",
      maxExperience: searchParams.get("maxExperience") || "",
      salaryMin: searchParams.get("salaryMin") || "",
    })
  }, [searchParams])

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams()

    if (filters.q) params.set("q", filters.q)
    if (filters.location) params.set("location", filters.location)
    if (filters.remote) params.set("remote", "true")
    if (filters.employmentType) params.set("employmentType", filters.employmentType)
    if (filters.minExperience) params.set("minExperience", filters.minExperience)
    if (filters.maxExperience) params.set("maxExperience", filters.maxExperience)
    if (filters.salaryMin) params.set("salaryMin", filters.salaryMin)
    params.set("page", "1")

    router.push(`/jobs?${params.toString()}`)
    setIsOpen(false)
  }, [filters, router])

  const removeFilter = useCallback(
    (filterKey: keyof typeof filters, value?: any) => {
      const newFilters = { ...filters }

      if (filterKey === "remote") {
        newFilters.remote = false
      } else if (filterKey === "experience") {
        newFilters.minExperience = ""
        newFilters.maxExperience = ""
      } else {
        newFilters[filterKey] = "" as any
      }

      setFilters(newFilters)

      const params = new URLSearchParams()
      if (newFilters.q) params.set("q", newFilters.q)
      if (newFilters.location) params.set("location", newFilters.location)
      if (newFilters.remote) params.set("remote", "true")
      if (newFilters.employmentType) params.set("employmentType", newFilters.employmentType)
      if (newFilters.minExperience) params.set("minExperience", newFilters.minExperience)
      if (newFilters.maxExperience) params.set("maxExperience", newFilters.maxExperience)
      if (newFilters.salaryMin) params.set("salaryMin", newFilters.salaryMin)
      params.set("page", "1")

      router.push(`/jobs?${params.toString()}`)
    },
    [filters, router],
  )

  const clearFilters = () => {
    setFilters({
      q: "",
      location: "",
      remote: false,
      employmentType: "",
      minExperience: "",
      maxExperience: "",
      salaryMin: "",
    })
    router.push("/jobs")
    setIsOpen(false)
  }

  const activeFilterCount = Object.entries(filters).filter(([key, value]) => value && key !== "q").length

  return (
    <div className="space-y-4">
      {/* Search and Filter Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs, companies, skills..."
            value={filters.q}
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="h-11 pl-10 pr-4"
          />
        </div>

        {/* Location Input - visible on larger screens */}
        <div className="relative hidden w-full sm:block sm:w-48 lg:w-64">
          <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Location"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="h-11 pl-10 pr-4"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button onClick={applyFilters} className="h-11 flex-1 sm:flex-none sm:px-6 hover:scale-[1.02] transition-transform">
            <Search className="mr-2 h-4 w-4 sm:hidden" />
            Search
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative h-11 gap-2 bg-transparent px-4 hover:scale-[1.02] transition-transform">
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount > 0 && (
                  <Badge variant="default" className="ml-1 h-5 min-w-5 rounded-full px-1.5 text-xs font-medium">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md">
              <SheetHeader className="pb-4">
                <SheetTitle className="text-xl">Filter Jobs</SheetTitle>
              </SheetHeader>

              <div className="space-y-6">
                {/* Location - shown in sheet for mobile */}
                <div className="space-y-2 sm:hidden">
                  <Label htmlFor="location-mobile" className="text-sm font-medium">
                    Location
                  </Label>
                  <Input
                    id="location-mobile"
                    placeholder="City, State, or Country"
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    className="h-11"
                  />
                </div>

                {/* Remote Toggle */}
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <Label htmlFor="remote" className="text-sm font-medium">
                      Remote Only
                    </Label>
                    <p className="text-xs text-muted-foreground">Show only remote positions</p>
                  </div>
                  <Switch
                    id="remote"
                    checked={filters.remote}
                    onCheckedChange={(checked) => setFilters({ ...filters, remote: checked })}
                  />
                </div>

                {/* Employment Type */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Employment Type</Label>
                  <Select
                    value={filters.employmentType}
                    onValueChange={(value) => setFilters({ ...filters, employmentType: value })}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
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
                  <Label className="text-sm font-medium">Experience (years)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="minExp" className="text-xs text-muted-foreground">
                        Minimum
                      </Label>
                      <Input
                        id="minExp"
                        type="number"
                        min="0"
                        placeholder="0"
                        value={filters.minExperience}
                        onChange={(e) => setFilters({ ...filters, minExperience: e.target.value })}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="maxExp" className="text-xs text-muted-foreground">
                        Maximum
                      </Label>
                      <Input
                        id="maxExp"
                        type="number"
                        min="0"
                        placeholder="10+"
                        value={filters.maxExperience}
                        onChange={(e) => setFilters({ ...filters, maxExperience: e.target.value })}
                        className="h-11"
                      />
                    </div>
                  </div>
                </div>

                {/* Minimum Salary */}
                <div className="space-y-2">
                  <Label htmlFor="salaryMin" className="text-sm font-medium">
                    Minimum Salary (USD)
                  </Label>
                  <Input
                    id="salaryMin"
                    type="number"
                    min="0"
                    placeholder="e.g., 50000"
                    value={filters.salaryMin}
                    onChange={(e) => setFilters({ ...filters, salaryMin: e.target.value })}
                    className="h-11"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button onClick={applyFilters} className="h-11 flex-1">
                    Apply Filters
                  </Button>
                  <Button variant="outline" onClick={clearFilters} className="h-11 gap-2 bg-transparent">
                    <X className="h-4 w-4" />
                    Clear
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Active Filters Display */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters.location && (
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              <MapPin className="h-3 w-3" />
              {filters.location}
              <X
                className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100"
                onClick={() => removeFilter("location")}
              />
            </Badge>
          )}
          {filters.remote && (
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              Remote Only
              <X
                className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100"
                onClick={() => removeFilter("remote")}
              />
            </Badge>
          )}
          {filters.employmentType && filters.employmentType !== "all" && (
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              {filters.employmentType}
              <X
                className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100"
                onClick={() => removeFilter("employmentType")}
              />
            </Badge>
          )}
          {(filters.minExperience || filters.maxExperience) && (
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              {filters.minExperience || "0"} - {filters.maxExperience || "10+"} years
              <X
                className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100"
                onClick={() => removeFilter("experience")}
              />
            </Badge>
          )}
          {filters.salaryMin && (
            <Badge variant="secondary" className="gap-1.5 px-3 py-1">
              ${Number.parseInt(filters.salaryMin).toLocaleString()}+
              <X
                className="h-3 w-3 cursor-pointer opacity-60 hover:opacity-100"
                onClick={() => removeFilter("salaryMin")}
              />
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
