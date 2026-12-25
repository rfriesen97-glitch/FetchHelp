"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Search, 
  Briefcase, 
  MessageSquare, 
  Star, 
  Clock,
  DollarSign,
  TrendingUp,
  Award,
  CheckCircle,
  Eye,
  Calendar,
  Shield
} from "lucide-react"

export function WorkerDashboard() {
  const [stats, setStats] = useState({
    activeBids: 5,
    activeJobs: 2,
    completedJobs: 28,
    totalEarned: 8750,
    reliabilityScore: 92,
    averageRating: 4.8,
    responseRate: 95
  })

  const [recentBids, setRecentBids] = useState([
    {
      id: "1",
      jobTitle: "Fix leaky kitchen faucet",
      amount: 125,
      status: "PENDING",
      submittedAt: new Date("2024-01-15"),
      customer: "Alice Johnson"
    },
    {
      id: "2",
      jobTitle: "Help move furniture to new apartment",
      amount: 280,
      status: "ACCEPTED",
      submittedAt: new Date("2024-01-14"),
      customer: "Bob Wilson"
    },
    {
      id: "3",
      jobTitle: "Set up home WiFi network",
      amount: 180,
      status: "REJECTED",
      submittedAt: new Date("2024-01-13"),
      customer: "Carol Davis"
    }
  ])

  const [activeJobs, setActiveJobs] = useState([
    {
      id: "1",
      title: "Help move furniture to new apartment",
      customer: "Bob Wilson",
      amount: 280,
      status: "IN_PROGRESS",
      deadline: new Date("2024-01-20")
    },
    {
      id: "2",
      title: "Install smart thermostat",
      customer: "Sarah Johnson",
      amount: 150,
      status: "AWARDED",
      deadline: new Date("2024-01-22")
    }
  ])

  const [availableJobs, setAvailableJobs] = useState([
    {
      id: "4",
      title: "Yard cleanup and debris removal",
      budget: 400,
      location: "Denver, CO",
      postedAt: new Date("2024-01-16"),
      bidsCount: 3
    },
    {
      id: "5",
      title: "Dog walking service for busy week",
      budget: 30,
      budgetType: "HOURLY",
      location: "Phoenix, AZ",
      postedAt: new Date("2024-01-16"),
      bidsCount: 2
    }
  ])

  const getBidStatusColor = (status: string) => {
    switch (status) {
      case "PENDING": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "ACCEPTED": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "REJECTED": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
  }

  const getJobStatusColor = (status: string) => {
    switch (status) {
      case "AWARDED": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "IN_PROGRESS": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "COMPLETED": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
  }

  const getReliabilityTier = (score: number) => {
    if (score >= 95) return { tier: "Exceptional", color: "text-emerald-600" }
    if (score >= 85) return { tier: "Excellent", color: "text-green-600" }
    if (score >= 75) return { tier: "Good", color: "text-blue-600" }
    if (score >= 60) return { tier: "Fair", color: "text-yellow-600" }
    return { tier: "Needs Improvement", color: "text-red-600" }
  }

  const reliability = getReliabilityTier(stats.reliabilityScore)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Worker Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Track your bids, jobs, and earnings</p>
          </div>
          <Link href="/jobs">
            <Button size="lg" className="mt-4 sm:mt-0">
              <Search className="w-5 h-5 mr-2" />
              Find Jobs
            </Button>
          </Link>
        </div>

        {/* Performance Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Performance</CardTitle>
            <CardDescription>Key metrics and ratings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{stats.averageRating}</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(stats.averageRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Average Rating</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{stats.completedJobs}</div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Jobs Completed</p>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-bold ${reliability.color}`}>{stats.reliabilityScore}%</div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Reliability Score</p>
                <Badge variant="outline" className="mt-1 text-xs">{reliability.tier}</Badge>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">${stats.totalEarned.toLocaleString()}</div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Total Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Bids</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeBids}</div>
              <p className="text-xs text-muted-foreground">Awaiting response</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeJobs}</div>
              <p className="text-xs text-muted-foreground">Currently working</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1,240</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.responseRate}%</div>
              <Progress value={stats.responseRate} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Bids */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Bids</CardTitle>
                    <CardDescription>Track the status of your job bids</CardDescription>
                  </div>
                  <Link href="/my-bids">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBids.map((bid) => (
                    <div key={bid.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-white">{bid.jobTitle}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${bid.amount}
                          </span>
                          <span>Customer: {bid.customer}</span>
                          <span>{bid.submittedAt.toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getBidStatusColor(bid.status)}>
                          {bid.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Jobs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Active Jobs</CardTitle>
                    <CardDescription>Jobs you're currently working on</CardDescription>
                  </div>
                  <Link href="/my-jobs">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-white">{job.title}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                          <span>Customer: {job.customer}</span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${job.amount}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Due: {job.deadline.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={getJobStatusColor(job.status)}>
                          {job.status.replace("_", " ")}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/jobs" className="block">
                  <Button className="w-full justify-start">
                    <Search className="w-4 h-4 mr-2" />
                    Find New Jobs
                  </Button>
                </Link>
                <Link href="/my-bids" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    My Bids
                  </Button>
                </Link>
                <Link href="/profile" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Award className="w-4 h-4 mr-2" />
                    Update Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* New Job Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle>New Opportunities</CardTitle>
                <CardDescription>Fresh jobs matching your skills</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availableJobs.map((job) => (
                    <div key={job.id} className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <Link href={`/jobs/${job.id}`} className="block">
                        <h4 className="font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                          {job.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            ${job.budget}{job.budgetType === "HOURLY" ? "/hr" : ""}
                          </span>
                          <span>•</span>
                          <span>{job.location}</span>
                          <span>•</span>
                          <span>{job.bidsCount} bids</span>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Link href="/jobs">
                    <Button variant="outline" className="w-full">
                      View All Jobs
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Tips for Success */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Tips for Success
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <li>• Respond to messages quickly</li>
                  <li>• Complete jobs on time</li>
                  <li>• Ask clarifying questions</li>
                  <li>• Update your profile regularly</li>
                  <li>• Build long-term relationships</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}