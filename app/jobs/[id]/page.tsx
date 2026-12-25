"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Clock, 
  Star, 
  MessageSquare,
  User,
  Shield,
  CheckCircle,
  AlertCircle,
  Camera
} from "lucide-react"
import { BidDrawer } from "@/components/jobs/bid-drawer"
import { formatDistanceToNow } from "date-fns"

// Mock job data
const mockJob = {
  id: "1",
  title: "Fix leaky kitchen faucet",
  description: "My kitchen faucet has been dripping for weeks and it's getting worse. Need someone experienced with plumbing to fix it quickly. The faucet is a standard single-handle model. I have basic tools but may need specialized plumbing tools. The job should take 1-2 hours for an experienced person.",
  budget: 150,
  budgetType: "FIXED" as const,
  location: "San Francisco, CA",
  address: "123 Main St, San Francisco, CA 94102",
  isRemote: false,
  desiredDate: new Date("2024-02-15"),
  status: "OPEN",
  createdAt: new Date("2024-01-10"),
  images: [
    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop&crop=center&auto=format&q=60",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop&crop=center&auto=format&q=60"
  ],
  category: {
    id: "2",
    name: "Handyman",
    slug: "handyman"
  },
  poster: {
    id: "user1",
    name: "Alice Johnson",
    image: null,
    averageRating: 4.8,
    totalReviews: 12,
    memberSince: new Date("2023-06-15"),
    location: "San Francisco, CA"
  }
}

// Mock bids data
const mockBids = [
  {
    id: "bid1",
    amount: 125,
    estimatedHours: 2,
    message: "I have 8 years of plumbing experience and can fix this quickly. I have all the necessary tools and can start tomorrow morning. I've fixed hundreds of similar faucets.",
    earliestStart: new Date("2024-02-12"),
    status: "PENDING" as const,
    createdAt: new Date("2024-01-11"),
    bidder: {
      id: "worker1",
      name: "John Smith",
      image: null,
      averageRating: 4.9,
      totalReviews: 156,
      reliabilityScore: 95,
      completedJobs: 89,
      memberSince: new Date("2022-03-10")
    }
  },
  {
    id: "bid2",
    amount: 140,
    estimatedHours: 1.5,
    message: "Licensed plumber with 12 years experience. I can diagnose and fix the issue same day. Warranty included on all work.",
    earliestStart: new Date("2024-02-11"),
    status: "PENDING" as const,
    createdAt: new Date("2024-01-11"),
    bidder: {
      id: "worker2",
      name: "Sarah Wilson",
      image: null,
      averageRating: 5.0,
      totalReviews: 203,
      reliabilityScore: 98,
      completedJobs: 145,
      memberSince: new Date("2021-08-22")
    }
  },
  {
    id: "bid3",
    amount: 110,
    estimatedHours: 3,
    message: "I'm a handyman with experience in plumbing repairs. I can fix your faucet and check for any other potential issues while I'm there.",
    earliestStart: new Date("2024-02-13"),
    status: "PENDING" as const,
    createdAt: new Date("2024-01-12"),
    bidder: {
      id: "worker3",
      name: "Mike Rodriguez",
      image: null,
      averageRating: 4.7,
      totalReviews: 78,
      reliabilityScore: 92,
      completedJobs: 67,
      memberSince: new Date("2023-01-15")
    }
  }
]

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const [job, setJob] = useState(mockJob)
  const [bids, setBids] = useState(mockBids)
  const [isLoading, setIsLoading] = useState(false)
  const [showBidDrawer, setShowBidDrawer] = useState(false)
  const [selectedBid, setSelectedBid] = useState<string | null>(null)

  const isOwner = session?.user?.id === job.poster.id
  const canBid = session?.user?.role === "WORKER" && !isOwner && job.status === "OPEN"
  const userBid = bids.find(bid => bid.bidder.id === session?.user?.id)

  const handleAcceptBid = async (bidId: string) => {
    // Mock API call to accept bid
    console.log("Accepting bid:", bidId)
    // In real app, this would create a contract and update job status
  }

  const handleRejectBid = async (bidId: string) => {
    // Mock API call to reject bid
    console.log("Rejecting bid:", bidId)
  }

  const formatBudget = (budget: number, type: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(budget)
    return type === "HOURLY" ? `${formatted}/hr` : formatted
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Jobs
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">{job.category.name}</Badge>
                      <Badge variant={job.status === "OPEN" ? "default" : "secondary"}>
                        {job.status}
                      </Badge>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {job.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.isRemote ? "Remote" : job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Needed by {job.desiredDate.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Posted {formatDistanceToNow(job.createdAt, { addSuffix: true })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-600">
                      {formatBudget(job.budget, job.budgetType)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {bids.length} bid{bids.length !== 1 ? 's' : ''} received
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {job.description}
                </p>
                
                {job.images && job.images.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                      Photos
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {job.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`Job image ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Bids Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Bids ({bids.length})</span>
                  {canBid && !userBid && (
                    <Button onClick={() => setShowBidDrawer(true)}>
                      Place Bid
                    </Button>
                  )}
                  {userBid && (
                    <Badge variant="outline">You've placed a bid</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bids.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No bids yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Be the first to bid on this job!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bids.map((bid) => (
                      <div
                        key={bid.id}
                        className={`border rounded-lg p-4 ${
                          selectedBid === bid.id ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : ""
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={bid.bidder.image || ""} />
                              <AvatarFallback>
                                {bid.bidder.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">
                                {bid.bidder.name}
                              </h4>
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  <span>{bid.bidder.averageRating}</span>
                                  <span>({bid.bidder.totalReviews})</span>
                                </div>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  <Shield className="w-4 h-4 text-green-500" />
                                  <span>{bid.bidder.reliabilityScore}% reliable</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-green-600">
                              ${bid.amount}
                            </div>
                            {bid.estimatedHours && (
                              <div className="text-sm text-gray-500">
                                ~{bid.estimatedHours} hours
                              </div>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-700 dark:text-gray-300 mb-3">
                          {bid.message}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Can start: {bid.earliestStart.toLocaleDateString()}
                          </div>
                          
                          {isOwner && bid.status === "PENDING" && (
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleRejectBid(bid.id)}
                              >
                                Decline
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleAcceptBid(bid.id)}
                              >
                                Accept Bid
                              </Button>
                            </div>
                          )}
                          
                          {!isOwner && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedBid(selectedBid === bid.id ? null : bid.id)}
                            >
                              View Profile
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job Poster */}
            <Card>
              <CardHeader>
                <CardTitle>Posted by</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={job.poster.image || ""} />
                    <AvatarFallback>
                      {job.poster.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {job.poster.name}
                    </h4>
                    <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{job.poster.averageRating}</span>
                      <span>({job.poster.totalReviews} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{job.poster.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Member since {job.poster.memberSince.toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Job Details */}
            <Card>
              <CardHeader>
                <CardTitle>Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Budget</span>
                  <span className="font-medium">
                    {formatBudget(job.budget, job.budgetType)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Location</span>
                  <span className="font-medium">
                    {job.isRemote ? "Remote" : job.location}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Needed by</span>
                  <span className="font-medium">
                    {job.desiredDate.toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Posted</span>
                  <span className="font-medium">
                    {formatDistanceToNow(job.createdAt, { addSuffix: true })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Status</span>
                  <Badge variant={job.status === "OPEN" ? "default" : "secondary"}>
                    {job.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Always communicate through the platform</li>
                  <li>• Verify worker credentials and reviews</li>
                  <li>• Don't pay outside the platform</li>
                  <li>• Report any suspicious activity</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Bid Drawer */}
      {showBidDrawer && (
        <BidDrawer
          job={job}
          isOpen={showBidDrawer}
          onClose={() => setShowBidDrawer(false)}
          onSubmit={(bidData) => {
            console.log("Submitting bid:", bidData)
            setShowBidDrawer(false)
            // In real app, this would submit the bid to the API
          }}
        />
      )}
    </div>
  )
}