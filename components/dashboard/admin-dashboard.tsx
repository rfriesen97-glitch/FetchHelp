"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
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
  CheckCircle,
  BarChart3,
  Activity
} from "lucide-react"

export function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 1247,
    totalJobs: 856,
    totalReviews: 2341,
    pendingDisputes: 12,
    totalRevenue: 45678,
    activeContracts: 89,
    monthlyGrowth: 15.2,
    platformHealth: 94
  })

  const [recentActivity, setRecentActivity] = useState([
    {
      id: "1",
      type: "user_signup",
      message: "New worker registered: John Smith",
      time: "2 minutes ago",
      severity: "info",
      icon: Users
    },
    {
      id: "2",
      type: "dispute",
      message: "Dispute raised for job #1234",
      time: "15 minutes ago",
      severity: "warning",
      icon: AlertTriangle
    },
    {
      id: "3",
      type: "review_flagged",
      message: "Review flagged for inappropriate content",
      time: "1 hour ago",
      severity: "error",
      icon: MessageSquare
    },
    {
      id: "4",
      type: "job_completed",
      message: "Job #5678 completed successfully",
      time: "2 hours ago",
      severity: "success",
      icon: CheckCircle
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

  const [systemMetrics, setSystemMetrics] = useState([
    { name: "Server Response Time", value: "245ms", status: "good", trend: "+5%" },
    { name: "Database Performance", value: "98.2%", status: "excellent", trend: "+2%" },
    { name: "Payment Success Rate", value: "99.7%", status: "excellent", trend: "0%" },
    { name: "User Satisfaction", value: "4.8/5", status: "good", trend: "+0.2" }
  ])

  const handleRecomputeReliability = async () => {
    console.log("Recomputing reliability scores...")
  }

  const handleExportData = (type: string) => {
    console.log(`Exporting ${type} data...`)
  }

  const handleModerationAction = (contentId: string, action: "approve" | "reject" | "ban") => {
    console.log(`${action} content ${contentId}`)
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-green-600"
      case "good": return "text-blue-600"
      case "warning": return "text-yellow-600"
      case "error": return "text-red-600"
      default: return "text-gray-600"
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
            Monitor platform activity and manage the FetchHelp ecosystem
          </p>
        </div>

        {/* Platform Health */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-green-600" />
              Platform Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-3xl font-bold text-green-600">{stats.platformHealth}%</div>
              <div className="flex-1">
                <Progress value={stats.platformHealth} className="h-3" />
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Excellent
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {systemMetrics.map((metric, index) => (
                <div key={index} className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className={`text-lg font-bold ${getStatusColor(metric.status)}`}>
                    {metric.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{metric.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{metric.trend}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.monthlyGrowth}% from last month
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
              <CardTitle className="text-sm font-medium">Pending Issues</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingDisputes}</div>
              <p className="text-xs text-muted-foreground">
                Require attention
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button onClick={handleRecomputeReliability} className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Recompute Scores
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExportData("users")}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Export Users
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExportData("jobs")}
                className="flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                View Analytics
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleExportData("contracts")}
                className="flex items-center gap-2"
              >
                <Shield className="w-4 h-4" />
                Security Audit
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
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
                    <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getSeverityColor(activity.severity)}`}>
                        <activity.icon className="w-4 h-4" />
                      </div>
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
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Flagged Content */}
            <Card>
              <CardHeader>
                <CardTitle>Content Moderation</CardTitle>
                <CardDescription>
                  Items requiring review
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {flaggedContent.map((item) => (
                    <div key={item.id} className="border rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <Badge variant="secondary" className="text-xs">{item.type}</Badge>
                          <p className="text-xs text-gray-500 mt-1">
                            Reported by: {item.reporter}
                          </p>
                        </div>
                        <Badge variant={item.status === "pending" ? "destructive" : "default"} className="text-xs">
                          {item.status}
                        </Badge>
                      </div>
                      
                      <div className="bg-gray-50 dark:bg-gray-800 rounded p-2 mb-3">
                        <p className="text-xs italic">"{item.content.substring(0, 50)}..."</p>
                      </div>

                      {item.status === "pending" && (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleModerationAction(item.id, "approve")}
                            className="flex items-center gap-1 text-xs"
                          >
                            <CheckCircle className="w-3 h-3" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleModerationAction(item.id, "reject")}
                            className="flex items-center gap-1 text-xs"
                          >
                            <Ban className="w-3 h-3" />
                            Remove
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">API Status</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">Online</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Database</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">Healthy</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Payment Gateway</span>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Email Service</span>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Degraded</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}