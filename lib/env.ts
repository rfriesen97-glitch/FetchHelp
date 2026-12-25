// Fix: Create environment configuration with safe defaults
export const env = {
  DATABASE_URL: process.env.DATABASE_URL || "postgresql://localhost:5432/fetchhelp",
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || "http://localhost:3000",
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || "development-secret-key",
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || "",
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || "",
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  NEXT_PUBLIC_MOCK: process.env.NEXT_PUBLIC_MOCK || "0",
}

export const isMockMode = env.NEXT_PUBLIC_MOCK === "1"

// Mock data fallbacks when in mock mode
export const mockData = {
  users: [
    {
      id: "1",
      name: "John Smith",
      email: "john@example.com",
      role: "WORKER",
      averageRating: 4.9,
      totalReviews: 156,
      reliabilityScore: 95
    },
    {
      id: "2", 
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "CUSTOMER",
      averageRating: 4.8,
      totalReviews: 12
    }
  ],
  jobs: [
    {
      id: "1",
      title: "Fix leaky kitchen faucet",
      description: "Need help fixing a dripping faucet",
      budget: 150,
      budgetType: "FIXED",
      status: "OPEN",
      location: "San Francisco, CA",
      createdAt: new Date(),
      category: { name: "Handyman", slug: "handyman" },
      poster: { name: "Alice Johnson", averageRating: 4.8, totalReviews: 12 },
      _count: { bids: 8 }
    }
  ]
}