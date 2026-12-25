"use client"

// Fix: Create missing my-jobs page referenced in dashboard
import { useState } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PlusCircle, Eye, Edit, MessageSquare, DollarSign, Users, Calendar } from "lucide-react"

export default function MyJobsPage() {
  const { data: session } = useSession()

  // Mock jobs data
  const jobs = [
    {
      id: "1",
      title: "Fix leaky kitchen faucet",
      status: "IN_PROGRESS",
      budget: 150,
      bidsCount: 8,
      createdAt: new Date("2024-01-15"),
      worker: { name: "John Smith", rating: 4.9 }
    },
    {
      id: "2",
      title: "Help move furniture to new apartment",
      status: "OPEN",
      budget: 300,
      bidsCount: 12,
      createdAt: new Date("2024-01-14")
    },
    {
      id: "3",
      title: "Set up home WiFi network",
      status: "COMPLETED",
      budget: 200,
      bidsCount: 5,
      createdAt: new Date("2024-01-10"),
      worker: { name: "Sarah Johnson", rating: 5.0 }
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPEN": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "IN_PROGRESS": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "COMPLETED": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
  }

  const filterJobs = (status?: string) => {
    if (!status) return jobs
    return jobs.filter(job => job.status === status)
  }

  if (!session || session.user.role !== "CUSTOMER") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <p>Only customers can view posted jobs.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Jobs</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your posted jobs</p>
          </div>
          <Link href="/jobs/post">
            <Button size="lg" className="mt-4 sm:mt-0">
              <PlusCircle className="w-5 h-5 mr-2" />
              Post New Job
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Jobs ({jobs.length})</TabsTrigger>
            <TabsTrigger value="open">Open ({filterJobs("OPEN").length})</TabsTrigger>
            <TabsTrigger value="in_progress">In Progress ({filterJobs("IN_PROGRESS").length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({filterJobs("COMPLETED").length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-4">
              {jobs.map((job) => (
                <Card key={job.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${job.budget}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {job.bidsCount} bids
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {job.createdAt.toLocaleDateString()}
                          </span>
                        </div>
                        {job.worker && (
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Working with: <span className="font-medium">{job.worker.name}</span> ({job.worker.rating}★)
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge className={getStatusColor(job.status)}>
                          {job.status.replace("_", " ")}
                        </Badge>
                        <div className="flex gap-2">
                          <Link href={`/jobs/${job.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </Link>
                          {job.status === "OPEN" && (
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                          )}
                          {job.worker && (
                            <Button size="sm">
                              <MessageSquare className="w-4 h-4 mr-1" />
                              Message
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="open">
            <div className="space-y-4">
              {filterJobs("OPEN").map((job) => (
                <Card key={job.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${job.budget}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {job.bidsCount} bids
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge className={getStatusColor(job.status)}>
                          {job.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Link href={`/jobs/${job.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View Bids
                            </Button>
                          </Link>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit Job
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in_progress">
            <div className="space-y-4">
              {filterJobs("IN_PROGRESS").map((job) => (
                <Card key={job.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${job.budget}
                          </span>
                        </div>
                        {job.worker && (
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Working with: <span className="font-medium">{job.worker.name}</span> ({job.worker.rating}★)
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge className={getStatusColor(job.status)}>
                          {job.status.replace("_", " ")}
                        </Badge>
                        <Button size="sm">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message Worker
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="space-y-4">
              {filterJobs("COMPLETED").length > 0 ? (
                filterJobs("COMPLETED").map((job) => (
                  <Card key={job.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {job.title}
                          </h3>
                          <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              ${job.budget}
                            </span>
                          </div>
                          {job.worker && (
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              Completed by: <span className="font-medium">{job.worker.name}</span> ({job.worker.rating}★)
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-3 ml-4">
                          <Badge className={getStatusColor(job.status)}>
                            {job.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            Leave Review
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No completed jobs yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Your completed jobs will appear here.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}