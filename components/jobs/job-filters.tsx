"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, X, MapPin, DollarSign, Calendar, Tag } from "lucide-react"

interface JobFiltersProps {
  onFiltersChange: (filters: JobFilters) => void
  categories?: Array<{ id: string; name: string; slug: string }>
}

export interface JobFilters {
  search?: string
  category?: string
  budgetMin?: number
  budgetMax?: number
  budgetType?: "FIXED" | "HOURLY"
  location?: string
  isRemote?: boolean
  datePosted?: "today" | "week" | "month" | "all"
  sortBy?: "newest" | "budget_high" | "budget_low" | "bids_count"
}

export function JobFilters({ onFiltersChange, categories = [] }: JobFiltersProps) {
  const [filters, setFilters] = useState<JobFilters>({
    datePosted: "all",
    sortBy: "newest"
  })
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [budgetRange, setBudgetRange] = useState([0, 10000])

  const updateFilters = (newFilters: Partial<JobFilters>) => {
    const updated = { ...filters, ...newFilters }
    setFilters(updated)
    onFiltersChange(updated)
  }

  const clearFilters = () => {
    const cleared: JobFilters = {
      datePosted: "all",
      sortBy: "newest"
    }
    setFilters(cleared)
    setBudgetRange([0, 10000])
    onFiltersChange(cleared)
  }

  const activeFiltersCount = Object.entries(filters).filter(([key, value]) => {
    if (key === "datePosted" && value === "all") return false
    if (key === "sortBy") return false
    return value !== undefined && value !== "" && value !== null
  }).length

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </CardTitle>
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="w-4 h-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">Search Jobs</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              id="search"
              placeholder="Search by title, description..."
              className="pl-10"
              value={filters.search || ""}
              onChange={(e) => updateFilters({ search: e.target.value })}
            />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Category</Label>
          <Select
            value={filters.category || ""}
            onValueChange={(value) => updateFilters({ category: value || undefined })}
          >
            <SelectTrigger>
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              id="location"
              placeholder="City, state, or zip code"
              className="pl-10"
              value={filters.location || ""}
              onChange={(e) => updateFilters({ location: e.target.value })}
            />
          </div>
        </div>

        {/* Remote Work */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="remote"
            checked={filters.isRemote || false}
            onCheckedChange={(checked) => updateFilters({ isRemote: checked as boolean })}
          />
          <Label htmlFor="remote">Remote work only</Label>
        </div>

        {/* Date Posted */}
        <div className="space-y-2">
          <Label>Date Posted</Label>
          <Select
            value={filters.datePosted || "all"}
            onValueChange={(value) => updateFilters({ datePosted: value as any })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This week</SelectItem>
              <SelectItem value="month">This month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort By */}
        <div className="space-y-2">
          <Label>Sort By</Label>
          <Select
            value={filters.sortBy || "newest"}
            onValueChange={(value) => updateFilters({ sortBy: value as any })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="budget_high">Highest budget</SelectItem>
              <SelectItem value="budget_low">Lowest budget</SelectItem>
              <SelectItem value="bids_count">Most bids</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Filters Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full"
        >
          {showAdvanced ? "Hide" : "Show"} Advanced Filters
        </Button>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="space-y-4 pt-4 border-t">
            {/* Budget Type */}
            <div className="space-y-2">
              <Label>Budget Type</Label>
              <Select
                value={filters.budgetType || ""}
                onValueChange={(value) => updateFilters({ budgetType: value as any || undefined })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Any budget type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any budget type</SelectItem>
                  <SelectItem value="FIXED">Fixed price</SelectItem>
                  <SelectItem value="HOURLY">Hourly rate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Budget Range */}
            <div className="space-y-3">
              <Label>Budget Range</Label>
              <div className="px-2">
                <Slider
                  value={budgetRange}
                  onValueChange={(value) => {
                    setBudgetRange(value)
                    updateFilters({
                      budgetMin: value[0],
                      budgetMax: value[1]
                    })
                  }}
                  max={10000}
                  min={0}
                  step={50}
                  className="w-full"
                />
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>${budgetRange[0].toLocaleString()}</span>
                <span>${budgetRange[1].toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}