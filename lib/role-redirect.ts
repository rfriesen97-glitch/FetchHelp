// Fix: Create missing role redirect utility
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function roleRedirect(allowedRoles: string[], fallbackPath = "/dashboard") {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect("/auth/signin")
  }
  
  if (!allowedRoles.includes(session.user.role)) {
    redirect(fallbackPath)
  }
  
  return session
}

export async function requireAuth() {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect("/auth/signin")
  }
  
  return session
}

export async function requireRole(role: string) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect("/auth/signin")
  }
  
  if (session.user.role !== role) {
    redirect("/dashboard")
  }
  
  return session
}