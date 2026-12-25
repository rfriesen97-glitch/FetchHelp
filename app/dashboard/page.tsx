import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { CustomerDashboard } from "@/components/dashboard/customer-dashboard"
import { WorkerDashboard } from "@/components/dashboard/worker-dashboard"
import { AdminDashboard } from "@/components/dashboard/admin-dashboard"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/signin")
  }

  if (session.user.role === "CUSTOMER") {
    return <CustomerDashboard />
  }

  if (session.user.role === "WORKER") {
    return <WorkerDashboard />
  }

  if (session.user.role === "ADMIN") {
    return <AdminDashboard />
  }

  // Default fallback
  return <CustomerDashboard />
}