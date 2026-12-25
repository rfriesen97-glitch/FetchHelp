"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Users, 
  Briefcase, 
  MessageSquare, 
  AlertTriangle,
  TrendingUp,
  DollarSign,
  Shield,
  RefreshCw,
  Download,
  Eye,
  Ban,
  CheckCircle
} from "lucide-react"

export default function AdminDashboard() {
  const { data: session } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalUsers: 1247,
    totalJobs: 856,
    totalReviews: 2341,
    pendingDisputes: 12,
    totalRevenue: 45678,
    activeContracts: 89
  })

  const [recentActivity, setRecentActivity] = useState([
    {
      id: "1",
      type: "user_signup",
      message: "New worker registered: John Smith",
      time: "2 minutes ago",
      severity: "info"
    },
    {
      id: "2",
      type: "dispute",
      message: "Dispute raised for job #1234",
      time: "15 minutes ago",
      severity: "warning"
    },
    {
      id: "3",
      type: "review_flagged",
      message: "Review flagged for inappropriate content",
      time: "1 hour ago",
      severity: "error"
    },
    {
      id: "4",
      type: "job_completed",
      message: "Job #5678 completed successfully",
      time: "2 hours ago",
      severity: "success"
    }
  ])

  const [flaggedContent, setFlaggedContent] = useState([
    {
      id: "1",
      type: "review",
      content: "This worker was terrible and unprofessional...",
      reporter: "Alice Johnson",
      reported: "Bob Wilson",
      reason: "Inappropriate language",
      status: "pending"
    },
    {
      id: "2",
      type: "job",
      content: "Need someone to help with illegal activities...",
      reporter: "System",
      reported: "Charlie Brown",
      reason: "Illegal content",
      status: "pending"
    }
  ])

  // Redirect if not admin
  if (session && session.user.role !== "ADMIN") {
    router.push("/dashboard")
    return null
  }

  const handleRecomputeReliability = async () => {
    // Mock API call to recompute reliability scores
    console.log("Recomputing reliability scores...")
  }

  const handleExportData = (type: string) => {
    // Mock CSV export
    console.log(`Exporting ${type} data...`)
  }

  const handleModerationAction = (contentId: string, action: "approve" | "reject" | "ban") => {
    console.log(`${action} content ${contentId}`)
    // Update flagged content state
    setFlaggedContent(prev => 
      prev.map(item => 
        item.id === contentId 
          ? { ...item, status: action === "approve" ? "approved" : "rejected" }
          : item
      )
    )
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "error": return "text-red-600 bg-red-50 dark:bg-red-900/20"
      case "warning": return "text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20"
      case "success": return "text-green-600 bg-green-50 dark:bg-green-900/20"
      default: return "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor platform activity and manage users
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalJobs.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +8% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +15% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Contracts</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeContracts}</div>
              <p className="text-xs text-muted-foreground">
                Currently in progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Disputes</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingDisputes}</div>
              <p className="text-xs text-muted-foreground">
                Require attention
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalReviews.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                4.8 average rating
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common administrative tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button onClick={handleRecomputeReliability} className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Recompute Reliability Scores
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExportData("users")}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Users CSV
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExportData("jobs")}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Jobs CSV
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExportData("contracts")}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Contracts CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="activity" className="space-y-6">
          <TabsList>
            <TabsTrigger value="activity">Recent Activity</TabsTrigger>
            <TabsTrigger value="moderation">Content Moderation</TabsTrigger>
            <TabsTrigger value="disputes">Disputes</TabsTrigger>
          </TabsList>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Platform Activity</CardTitle>
                <CardDescription>
                  Latest events and user actions across the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className={`w-2 h-2 rounded-full mt-2 ${getSeverityColor(activity.severity)}`}></div>
                      <div className="flex-1">
                        <p className="text-gray-900 dark:text-white">{activity.message}</p>
                        <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="moderation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Flagged Content</CardTitle>
                <CardDescription>
                  Content that has been reported and requires moderation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {flaggedContent.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{item.type}</Badge>
                            <Badge variant={item.status === "pending" ? "destructive" : "default"}>
                              {item.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Reported by: {item.reporter} | Reason: {item.reason}
                          </p>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-gray-800 rounded p-3 mb-4">
                        <p className="text-sm italic">"{item.content}"</p>
                      </div>

                      {item.status === "pending" && (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleModerationAction(item.id, "approve")}
                            className="flex items-center gap-1"
                          >
                            <CheckCircle className="w-3 h-3" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleModerationAction(item.id, "reject")}
                            className="flex items-center gap-1"
                          >
                            <Ban className="w-3 h-3" />
                            Remove
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleModerationAction(item.id, "ban")}
                            className="flex items-center gap-1"
                          >
                            <Shield className="w-3 h-3" />
                            Ban User
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="disputes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Disputes</CardTitle>
                <CardDescription>
                  Contract disputes that require admin intervention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No active disputes
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All disputes have been resolved. Great job!
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}