"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Shield, MapPin, Calendar } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

interface WorkerMiniCardProps {
  worker: {
    id: string
    name: string
    image?: string
    location?: string
    averageRating: number
    totalReviews: number
    reliabilityScore: number
    completedJobs?: number
    createdAt: Date
    bio?: string
  }
  className?: string
}

export function WorkerMiniCard({ worker, className }: WorkerMiniCardProps) {
  const getReliabilityColor = (score: number) => {
    if (score >= 95) return "text-emerald-600"
    if (score >= 85) return "text-green-600"
    if (score >= 75) return "text-blue-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getReliabilityLabel = (score: number) => {
    if (score >= 95) return "Exceptional"
    if (score >= 85) return "Excellent"
    if (score >= 75) return "Good"
    if (score >= 60) return "Fair"
    return "Needs Improvement"
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={worker.image || ""} />
            <AvatarFallback>
              {worker.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-gray-900 dark:text-white truncate">
              {worker.name}
            </h3>
            
            <div className="flex items-center gap-3 mt-1">
              {worker.totalReviews > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{worker.averageRating.toFixed(1)}</span>
                  <span className="text-sm text-gray-500">({worker.totalReviews})</span>
                </div>
              )}
              
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-green-500" />
                <span className={`text-sm font-medium ${getReliabilityColor(worker.reliabilityScore)}`}>
                  {worker.reliabilityScore}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-1 mt-1">
              <Badge variant="outline" className="text-xs">
                {getReliabilityLabel(worker.reliabilityScore)}
              </Badge>
              {worker.completedJobs && (
                <Badge variant="secondary" className="text-xs">
                  {worker.completedJobs} jobs
                </Badge>
              )}
            </div>
            
            {worker.bio && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                {worker.bio}
              </p>
            )}
            
            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
              {worker.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{worker.location}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>Member {formatDistanceToNow(new Date(worker.createdAt), { addSuffix: true })}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}