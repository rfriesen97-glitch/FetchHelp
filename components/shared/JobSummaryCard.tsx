"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Clock, 
  Star,
  User
} from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface JobSummaryCardProps {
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
  className?: string
}

export function JobSummaryCard({ job, className }: JobSummaryCardProps) {
  const formatBudget = (budget?: number, type?: string) => {
    if (!budget) return "Budget not specified"
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(budget)
    return type === "HOURLY" ? `${formatted}/hr` : formatted
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{job.category.name}</Badge>
              <Badge variant={job.status === "OPEN" ? "default" : "secondary"}>
                {job.status}
              </Badge>
            </div>
            <CardTitle className="text-lg">{job.title}</CardTitle>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-green-600">
              {formatBudget(job.budget, job.budgetType)}
            </div>
            {job._count?.bids && job._count.bids > 0 && (
              <div className="text-sm text-gray-500">
                {job._count.bids} bid{job._count.bids !== 1 ? 's' : ''}
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
          {job.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{job.isRemote ? "Remote" : job.location || "Location not specified"}</span>
          </div>
          
          {job.desiredDate && (
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Needed by {new Date(job.desiredDate).toLocaleDateString()}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Posted {formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })}</span>
          </div>

          <div className="flex items-center gap-2">
            <Avatar className="w-4 h-4">
              <AvatarImage src={job.poster.image || ""} />
              <AvatarFallback className="text-xs">
                {job.poster.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <span>{job.poster.name || "Anonymous"}</span>
            {job.poster.totalReviews > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs">{job.poster.averageRating.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}