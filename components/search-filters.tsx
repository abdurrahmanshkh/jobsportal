"use client"

import { useState, useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, X } from "lucide-react"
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
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs, companies, skills..."
            value={filters.q}
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="pl-10"
          />
        </div>
        <Button onClick={applyFilters}>Search</Button>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="relative bg-transparent">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="ml-2 h-5 w-5 rounded-full p-0 text-xs">{activeFilterCount}</Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filter Jobs</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="City, State, or Country"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="remote">Remote Only</Label>
                <Switch
                  id="remote"
                  checked={filters.remote}
                  onCheckedChange={(checked) => setFilters({ ...filters, remote: checked })}
                />
              </div>

              <div className="space-y-2">
                <Label>Employment Type</Label>
                <Select
                  value={filters.employmentType}
                  onValueChange={(value) => setFilters({ ...filters, employmentType: value })}
                >
                  <SelectTrigger>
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minExp">Min Experience (years)</Label>
                  <Input
                    id="minExp"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={filters.minExperience}
                    onChange={(e) => setFilters({ ...filters, minExperience: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxExp">Max Experience (years)</Label>
                  <Input
                    id="maxExp"
                    type="number"
                    min="0"
                    placeholder="10+"
                    value={filters.maxExperience}
                    onChange={(e) => setFilters({ ...filters, maxExperience: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="salaryMin">Minimum Salary (USD)</Label>
                <Input
                  id="salaryMin"
                  type="number"
                  min="0"
                  placeholder="50000"
                  value={filters.salaryMin}
                  onChange={(e) => setFilters({ ...filters, salaryMin: e.target.value })}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={applyFilters} className="flex-1">
                  Apply Filters
                </Button>
                <Button variant="outline" onClick={clearFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.location && (
            <Badge variant="secondary" className="gap-1">
              Location: {filters.location}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setFilters({ ...filters, location: "" })} />
            </Badge>
          )}
          {filters.remote && (
            <Badge variant="secondary" className="gap-1">
              Remote Only
              <X className="h-3 w-3 cursor-pointer" onClick={() => setFilters({ ...filters, remote: false })} />
            </Badge>
          )}
          {filters.employmentType && filters.employmentType !== "all" && (
            <Badge variant="secondary" className="gap-1">
              {filters.employmentType}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setFilters({ ...filters, employmentType: "" })} />
            </Badge>
          )}
          {(filters.minExperience || filters.maxExperience) && (
            <Badge variant="secondary" className="gap-1">
              Exp: {filters.minExperience || "0"} - {filters.maxExperience || "10+"} years
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => setFilters({ ...filters, minExperience: "", maxExperience: "" })}
              />
            </Badge>
          )}
          {filters.salaryMin && (
            <Badge variant="secondary" className="gap-1">
              Min Salary: ${Number.parseInt(filters.salaryMin).toLocaleString()}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setFilters({ ...filters, salaryMin: "" })} />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
