// Fix: Create missing dashboard data functions referenced in components
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function getWorkerDashboardData() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== "WORKER") {
      throw new Error("Unauthorized")
    }

    // Mock data for now - replace with actual Prisma queries
    return {
      stats: {
        activeBids: 5,
        activeJobs: 2,
        completedJobs: 28,
        totalEarned: 8750,
        reliabilityScore: 92,
        averageRating: 4.8,
        responseRate: 95
      },
      recentBids: [
        {
          id: "1",
          jobTitle: "Fix leaky kitchen faucet",
          amount: 125,
          status: "PENDING",
          submittedAt: new Date("2024-01-15"),
          customer: "Alice Johnson"
        }
      ],
      activeJobs: [
        {
          id: "1",
          title: "Help move furniture to new apartment",
          customer: "Bob Wilson",
          amount: 280,
          status: "IN_PROGRESS",
          deadline: new Date("2024-01-20")
        }
      ],
      availableJobs: [
        {
          id: "4",
          title: "Yard cleanup and debris removal",
          budget: 400,
          location: "Denver, CO",
          postedAt: new Date("2024-01-16"),
          bidsCount: 3
        }
      ]
    }
  } catch (error) {
    console.error("Error fetching worker dashboard data:", error)
    return null
  }
}

export async function getCustomerDashboardData() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== "CUSTOMER") {
      throw new Error("Unauthorized")
    }

    // Mock data for now - replace with actual Prisma queries
    return {
      stats: {
        activeJobs: 3,
        completedJobs: 12,
        totalSpent: 2450,
        averageRating: 4.8,
        pendingBids: 15
      },
      recentJobs: [
        {
          id: "1",
          title: "Fix leaky kitchen faucet",
          status: "IN_PROGRESS",
          budget: 150,
          bidsCount: 8,
          createdAt: new Date("2024-01-15"),
          worker: { name: "John Smith", rating: 4.9 }
        }
      ],
      recentActivity: [
        {
          id: "1",
          type: "bid_received",
          message: "New bid received on 'Fix leaky kitchen faucet'",
          time: "2 hours ago"
        }
      ]
    }
  } catch (error) {
    console.error("Error fetching customer dashboard data:", error)
    return null
  }
}

export async function getAdminDashboardData() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id || session.user.role !== "ADMIN") {
      throw new Error("Unauthorized")
    }

    // Mock data for now - replace with actual Prisma queries
    return {
      stats: {
        totalUsers: 1247,
        totalJobs: 856,
        totalReviews: 2341,
        pendingDisputes: 12,
        totalRevenue: 45678,
        activeContracts: 89,
        monthlyGrowth: 15.2,
        platformHealth: 94
      },
      recentActivity: [
        {
          id: "1",
          type: "user_signup",
          message: "New worker registered: John Smith",
          time: "2 minutes ago",
          severity: "info"
        }
      ],
      flaggedContent: [
        {
          id: "1",
          type: "review",
          content: "This worker was terrible and unprofessional...",
          reporter: "Alice Johnson",
          reported: "Bob Wilson",
          reason: "Inappropriate language",
          status: "pending"
        }
      ]
    }
  } catch (error) {
    console.error("Error fetching admin dashboard data:", error)
    return null
  }
}