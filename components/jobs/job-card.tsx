"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  User, 
  Calendar,
  Star,
  MessageSquare
} from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface JobCardProps {
  job: {
    id: string
    title: string
    description: string
    budget?: number
    budgetType: "FIXED" | "HOURLY"
    location?: string
    isRemote: boolean
    desiredDate?: Date
    status: string
    createdAt: Date
    category: {
      name: string
      slug: string
    }
    poster: {
      name?: string
      image?: string
      averageRating: number
      totalReviews: number
    }
    _count?: {
      bids: number
    }
  }
  showBidButton?: boolean
  showViewButton?: boolean
  variant?: "default" | "compact"
}

export function JobCard({ 
  job, 
  showBidButton = false, 
  showViewButton = true,
  variant = "default" 
}: JobCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  const truncatedDescription = job.description.length > 150 
    ? job.description.substring(0, 150) + "..."
    : job.description

  const formatBudget = (budget?: number, type?: string) => {
    if (!budget) return "Budget not specified"
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(budget)
    return type === "HOURLY" ? `${formatted}/hr` : formatted
  }

  if (variant === "compact") {
    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <Link href={`/jobs/${job.id}`} className="block">
                <h3 className="font-semibold text-gray-900 hover:text-blue-600 truncate">
                  {job.title}
                </h3>
              </Link>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {job.description}
              </p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {formatBudget(job.budget, job.budgetType)}
                </span>
                {job.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </span>
                )}
              </div>
            </div>
            <Badge variant="secondary" className="ml-2">
              {job.category.name}
            </Badge>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Link href={`/jobs/${job.id}`}>
              <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                {job.title}
              </h3>
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary">{job.category.name}</Badge>
              <Badge variant={job.status === "OPEN" ? "default" : "secondary"}>
                {job.status}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-green-600">
              {formatBudget(job.budget, job.budgetType)}
            </div>
            {job._count?.bids && job._count.bids > 0 && (
              <div className="text-sm text-gray-500 flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                {job._count.bids} bid{job._count.bids !== 1 ? 's' : ''}
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-gray-600 mb-4">
          {isExpanded ? job.description : truncatedDescription}
          {job.description.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:text-blue-700 ml-1 text-sm font-medium"
            >
              {isExpanded ? "Show less" : "Show more"}
            </button>
          )}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span>{job.isRemote ? "Remote" : job.location || "Location not specified"}</span>
          </div>
          
          {job.desiredDate && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>Needed by {new Date(job.desiredDate).toLocaleDateString()}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>Posted {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}</span>
          </div>

          <div className="flex items-center gap-2">
            <Avatar className="w-5 h-5">
              <AvatarImage src={job.poster.image || ""} />
              <AvatarFallback className="text-xs">
                {job.poster.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <span>{job.poster.name || "Anonymous"}</span>
            {job.poster.totalReviews > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{job.poster.averageRating.toFixed(1)}</span>
                <span className="text-gray-400">({job.poster.totalReviews})</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex gap-2">
        {showViewButton && (
          <Link href={`/jobs/${job.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
        )}
        {showBidButton && job.status === "OPEN" && (
          <Link href={`/jobs/${job.id}/bid`} className="flex-1">
            <Button className="w-full">
              Place Bid
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  )
}