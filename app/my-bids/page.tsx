"use client"

// Fix: Create missing my-bids page referenced in navigation
import { useState } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, DollarSign, Calendar, Eye, Edit } from "lucide-react"

export default function MyBidsPage() {
  const { data: session } = useSession()

  // Mock bids data
  const bids = [
    {
      id: "1",
      jobTitle: "Fix leaky kitchen faucet",
      amount: 125,
      status: "PENDING",
      submittedAt: new Date("2024-01-15"),
      customer: "Alice Johnson",
      message: "I have 8 years of plumbing experience and can fix this quickly."
    },
    {
      id: "2",
      jobTitle: "Help move furniture to new apartment",
      amount: 280,
      status: "ACCEPTED",
      submittedAt: new Date("2024-01-14"),
      customer: "Bob Wilson",
      message: "Experienced mover with proper equipment."
    },
    {
      id: "3",
      jobTitle: "Set up home WiFi network",
      amount: 180,
      status: "REJECTED",
      submittedAt: new Date("2024-01-13"),
      customer: "Carol Davis",
      message: "IT professional with network setup expertise."
    }
  ]

  const getBidStatusColor = (status: string) => {
    switch (status) {
      case "PENDING": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "ACCEPTED": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "REJECTED": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
    }
  }

  const filterBids = (status?: string) => {
    if (!status) return bids
    return bids.filter(bid => bid.status === status)
  }

  if (!session || session.user.role !== "WORKER") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <p>Only workers can view bids.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Bids</h1>
          <p className="text-gray-600 dark:text-gray-400">Track and manage your job bids</p>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Bids ({bids.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({filterBids("PENDING").length})</TabsTrigger>
            <TabsTrigger value="accepted">Accepted ({filterBids("ACCEPTED").length})</TabsTrigger>
            <TabsTrigger value="rejected">Rejected ({filterBids("REJECTED").length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-4">
              {bids.map((bid) => (
                <Card key={bid.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {bid.jobTitle}
                        </h3>
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${bid.amount}
                          </span>
                          <span>Customer: {bid.customer}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {bid.submittedAt.toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {bid.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge className={getBidStatusColor(bid.status)}>
                          {bid.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View Job
                          </Button>
                          {bid.status === "PENDING" && (
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4 mr-1" />
                              Edit Bid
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

          <TabsContent value="pending">
            <div className="space-y-4">
              {filterBids("PENDING").map((bid) => (
                <Card key={bid.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {bid.jobTitle}
                        </h3>
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${bid.amount}
                          </span>
                          <span>Customer: {bid.customer}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                          {bid.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge className={getBidStatusColor(bid.status)}>
                          {bid.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit Bid
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="accepted">
            <div className="space-y-4">
              {filterBids("ACCEPTED").map((bid) => (
                <Card key={bid.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {bid.jobTitle}
                        </h3>
                        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            ${bid.amount}
                          </span>
                          <span>Customer: {bid.customer}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                          {bid.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Badge className={getBidStatusColor(bid.status)}>
                          {bid.status}
                        </Badge>
                        <Button size="sm">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message Customer
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rejected">
            <div className="space-y-4">
              {filterBids("REJECTED").length > 0 ? (
                filterBids("REJECTED").map((bid) => (
                  <Card key={bid.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {bid.jobTitle}
                          </h3>
                          <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              ${bid.amount}
                            </span>
                            <span>Customer: {bid.customer}</span>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400">
                            {bid.message}
                          </p>
                        </div>
                        <Badge className={getBidStatusColor(bid.status)}>
                          {bid.status}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No rejected bids
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Keep submitting quality bids to win more jobs!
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