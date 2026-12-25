"use client"

import { useState, useEffect } from "react"
import { JobCard } from "@/components/jobs/job-card"
import { JobFilters, type JobFilters as JobFiltersType } from "@/components/jobs/job-filters"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { 
  Search, 
  MapPin, 
  Filter,
  Grid3X3,
  List,
  SlidersHorizontal
} from "lucide-react"

// Mock data - replace with API calls
const mockJobs = [
  {
    id: "1",
    title: "Fix leaky kitchen faucet",
    description: "My kitchen faucet has been dripping for weeks and it's getting worse. Need someone experienced with plumbing to fix it quickly. The faucet is a standard single-handle model.",
    budget: 150,
    budgetType: "FIXED" as const,
    location: "San Francisco, CA",
    isRemote: false,
    desiredDate: new Date("2024-02-15"),
    status: "OPEN",
    createdAt: new Date("2024-01-10"),
    category: {
      name: "Handyman",
      slug: "handyman"
    },
    poster: {
      name: "Alice Johnson",
      image: null,
      averageRating: 4.8,
      totalReviews: 12
    },
    _count: {
      bids: 8
    }
  },
  {
    id: "2",
    title: "Help move furniture to new apartment",
    description: "Moving to a new apartment next weekend and need help with heavy furniture. Have a couch, dining table, dresser, and a few boxes. Truck not needed, just muscle!",
    budget: 300,
    budgetType: "FIXED" as const,
    location: "Austin, TX",
    isRemote: false,
    desiredDate: new Date("2024-02-20"),
    status: "OPEN",
    createdAt: new Date("2024-01-12"),
    category: {
      name: "Moving & Delivery",
      slug: "moving-delivery"
    },
    poster: {
      name: "Bob Wilson",
      image: null,
      averageRating: 4.5,
      totalReviews: 8
    },
    _count: {
      bids: 12
    }
  },
  {
    id: "3",
    title: "Set up home WiFi network",
    description: "Just moved into a new house and need help setting up a reliable WiFi network. Have the router and modem, just need someone to configure everything properly.",
    budget: 75,
    budgetType: "HOURLY" as const,
    location: "Seattle, WA",
    isRemote: false,
    desiredDate: new Date("2024-02-18"),
    status: "OPEN",
    createdAt: new Date("2024-01-14"),
    category: {
      name: "Tech Support",
      slug: "tech-support"
    },
    poster: {
      name: "Carol Davis",
      image: null,
      averageRating: 4.9,
      totalReviews: 15
    },
    _count: {
      bids: 5
    }
  },
  {
    id: "4",
    title: "Weekly grocery pickup service",
    description: "Looking for someone reliable to do weekly grocery shopping for elderly parent. Need someone trustworthy who can follow a shopping list and handle special dietary requirements.",
    budget: 25,
    budgetType: "HOURLY" as const,
    location: "Portland, OR",
    isRemote: false,
    desiredDate: new Date("2024-02-16"),
    status: "OPEN",
    createdAt: new Date("2024-01-11"),
    category: {
      name: "Errands",
      slug: "errands"
    },
    poster: {
      name: "David Chen",
      image: null,
      averageRating: 4.7,
      totalReviews: 20
    },
    _count: {
      bids: 3
    }
  },
  {
    id: "5",
    title: "Yard cleanup and debris removal",
    description: "Need help cleaning up backyard after storm damage. Lots of branches, leaves, and some damaged fence panels to haul away. Have truck access to property.",
    budget: 400,
    budgetType: "FIXED" as const,
    location: "Denver, CO",
    isRemote: false,
    desiredDate: new Date("2024-02-22"),
    status: "OPEN",
    createdAt: new Date("2024-01-13"),
    category: {
      name: "Yard Work",
      slug: "yard-work"
    },
    poster: {
      name: "Emma Rodriguez",
      image: null,
      averageRating: 4.6,
      totalReviews: 9
    },
    _count: {
      bids: 7
    }
  },
  {
    id: "6",
    title: "Dog walking service for busy week",
    description: "Going out of town for work and need someone to walk my golden retriever twice daily. Dog is friendly and well-behaved. Need someone experienced with large dogs.",
    budget: 30,
    budgetType: "HOURLY" as const,
    location: "Phoenix, AZ",
    isRemote: false,
    desiredDate: new Date("2024-02-19"),
    status: "OPEN",
    createdAt: new Date("2024-01-15"),
    category: {
      name: "Pet Care",
      slug: "pet-care"
    },
    poster: {
      name: "Frank Miller",
      image: null,
      averageRating: 4.4,
      totalReviews: 6
    },
    _count: {
      bids: 4
    }
  }
]

const mockCategories = [
  { id: "1", name: "Tech Support", slug: "tech-support" },
  { id: "2", name: "Handyman", slug: "handyman" },
  { id: "3", name: "Moving & Delivery", slug: "moving-delivery" },
  { id: "4", name: "Cleaning", slug: "cleaning" },
  { id: "5", name: "Yard Work", slug: "yard-work" },
  { id: "6", name: "Pet Care", slug: "pet-care" },
  { id: "7", name: "Errands", slug: "errands" }
]

export default function JobsPage() {
  const [jobs, setJobs] = useState(mockJobs)
  const [filteredJobs, setFilteredJobs] = useState(mockJobs)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)

  const handleFiltersChange = (filters: JobFiltersType) => {
    let filtered = [...jobs]

    // Search filter
    if (filters.search) {
      const query = filters.search.toLowerCase()
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.category.name.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(job => job.category.slug === filters.category)
    }

    // Location filter
    if (filters.location) {
      const query = filters.location.toLowerCase()
      filtered = filtered.filter(job => 
        job.location?.toLowerCase().includes(query)
      )
    }

    // Remote filter
    if (filters.isRemote) {
      filtered = filtered.filter(job => job.isRemote)
    }

    // Budget filters
    if (filters.budgetMin !== undefined) {
      filtered = filtered.filter(job => job.budget && job.budget >= filters.budgetMin!)
    }
    if (filters.budgetMax !== undefined) {
      filtered = filtered.filter(job => job.budget && job.budget <= filters.budgetMax!)
    }

    // Budget type filter
    if (filters.budgetType) {
      filtered = filtered.filter(job => job.budgetType === filters.budgetType)
    }

    // Date filter
    if (filters.datePosted && filters.datePosted !== "all") {
      const now = new Date()
      const filterDate = new Date()
      
      switch (filters.datePosted) {
        case "today":
          filterDate.setDate(now.getDate() - 1)
          break
        case "week":
          filterDate.setDate(now.getDate() - 7)
          break
        case "month":
          filterDate.setMonth(now.getMonth() - 1)
          break
      }
      
      filtered = filtered.filter(job => job.createdAt >= filterDate)
    }

    // Sort
    switch (filters.sortBy) {
      case "newest":
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        break
      case "budget_high":
        filtered.sort((a, b) => (b.budget || 0) - (a.budget || 0))
        break
      case "budget_low":
        filtered.sort((a, b) => (a.budget || 0) - (b.budget || 0))
        break
      case "bids_count":
        filtered.sort((a, b) => (b._count?.bids || 0) - (a._count?.bids || 0))
        break
    }

    setFilteredJobs(filtered)
  }

  const popularCategories = [
    "Tech Support",
    "Handyman", 
    "Moving & Delivery",
    "Cleaning",
    "Yard Work"
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Find Work
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse available jobs and submit your bids
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search jobs by title, description, or category..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>
                <div className="flex border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Popular Categories */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Popular Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {popularCategories.map((category) => (
              <Badge
                key={category}
                variant="secondary"
                className="cursor-pointer hover:bg-blue-100 hover:text-blue-800 dark:hover:bg-blue-900 dark:hover:text-blue-200"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex gap-6">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="w-80 flex-shrink-0">
              <JobFilters 
                onFiltersChange={handleFiltersChange}
                categories={mockCategories}
              />
            </div>
          )}

          {/* Jobs List */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
                {[...Array(6)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-4 w-3/4 mb-2" />
                      <Skeleton className="h-4 w-1/2 mb-4" />
                      <Skeleton className="h-20 w-full mb-4" />
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Jobs Grid/List */}
            {!isLoading && (
              <>
                {filteredJobs.length > 0 ? (
                  <div className={`grid gap-6 ${
                    viewMode === "grid" 
                      ? "md:grid-cols-2 lg:grid-cols-3" 
                      : "grid-cols-1"
                  }`}>
                    {filteredJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        showBidButton={true}
                        variant={viewMode === "list" ? "compact" : "default"}
                      />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                        No jobs found
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Try adjusting your search criteria or check back later for new opportunities.
                      </p>
                      <Button variant="outline" onClick={() => window.location.reload()}>
                        Refresh Jobs
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}