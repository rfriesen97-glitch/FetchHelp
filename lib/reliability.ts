/**
 * Reliability Score Calculation Utility
 * 
 * Computes a worker's reliability score (0-100) based on various factors:
 * - Job completion rate
 * - On-time delivery rate
 * - Customer satisfaction (average rating)
 * - Response time to messages
 * - Profile completeness
 * - Account age and activity
 */

export interface ReliabilityFactors {
  completedJobs: number
  totalJobs: number
  onTimeDeliveries: number
  averageRating: number
  totalReviews: number
  averageResponseTime: number // in hours
  profileCompleteness: number // 0-1
  accountAgeMonths: number
  disputesRaised: number
  disputesResolved: number
}

export function calculateReliabilityScore(factors: ReliabilityFactors): number {
  const {
    completedJobs,
    totalJobs,
    onTimeDeliveries,
    averageRating,
    totalReviews,
    averageResponseTime,
    profileCompleteness,
    accountAgeMonths,
    disputesRaised,
    disputesResolved
  } = factors

  // Base completion rate (40% weight)
  const completionRate = totalJobs > 0 ? completedJobs / totalJobs : 0
  const completionScore = completionRate * 40

  // On-time delivery rate (25% weight)
  const onTimeRate = completedJobs > 0 ? onTimeDeliveries / completedJobs : 0
  const onTimeScore = onTimeRate * 25

  // Customer satisfaction (20% weight)
  const satisfactionScore = totalReviews > 0 ? (averageRating / 5) * 20 : 0

  // Response time (5% weight) - better score for faster response
  const responseScore = Math.max(0, 5 - (averageResponseTime / 24) * 5)

  // Profile completeness (5% weight)
  const profileScore = profileCompleteness * 5

  // Account maturity bonus (3% weight)
  const maturityScore = Math.min(3, accountAgeMonths / 12 * 3)

  // Dispute penalty (2% weight)
  const disputeRate = totalJobs > 0 ? disputesRaised / totalJobs : 0
  const disputeScore = Math.max(0, 2 - disputeRate * 10)

  // Calculate total score
  let totalScore = completionScore + onTimeScore + satisfactionScore + 
                   responseScore + profileScore + maturityScore + disputeScore

  // Apply minimum thresholds
  if (totalJobs < 3) {
    totalScore *= 0.8 // Reduce score for new workers
  }
  
  if (totalReviews < 5) {
    totalScore *= 0.9 // Reduce score for workers with few reviews
  }

  // Clamp to 0-100 range
  return Math.max(0, Math.min(100, Math.round(totalScore)))
}

/**
 * Get reliability score tier and description
 */
export function getReliabilityTier(score: number): {
  tier: string
  description: string
  color: string
} {
  if (score >= 95) {
    return {
      tier: "Exceptional",
      description: "Top-tier reliability with outstanding track record",
      color: "text-emerald-600"
    }
  } else if (score >= 85) {
    return {
      tier: "Excellent",
      description: "Highly reliable with consistent quality delivery",
      color: "text-green-600"
    }
  } else if (score >= 75) {
    return {
      tier: "Good",
      description: "Reliable worker with good performance history",
      color: "text-blue-600"
    }
  } else if (score >= 60) {
    return {
      tier: "Fair",
      description: "Decent reliability but room for improvement",
      color: "text-yellow-600"
    }
  } else {
    return {
      tier: "Needs Improvement",
      description: "Below average reliability, proceed with caution",
      color: "text-red-600"
    }
  }
}

/**
 * Calculate distance between two coordinates using Haversine formula
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3959 // Earth's radius in miles
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)
  
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180)
}

/**
 * Mock function to recompute all worker reliability scores
 * In production, this would be run as a nightly cron job
 */
export async function recomputeAllReliabilityScores(): Promise<void> {
  console.log("Starting reliability score recomputation...")
  
  // In a real implementation, this would:
  // 1. Fetch all workers from database
  // 2. Calculate their reliability factors
  // 3. Update their reliability scores
  // 4. Log the results
  
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 2000))
  console.log("Reliability scores updated for all workers")
}