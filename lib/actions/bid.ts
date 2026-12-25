"use server"

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { bidSchema, type BidInput } from '@/lib/validations/bid'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function submitBid(jobId: string, data: BidInput) {
  try {
    // Get current user session
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      throw new Error('Authentication required')
    }

    // Validate input data
    const validatedData = bidSchema.parse(data)

    // Check if job exists and is open for bidding
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      select: { 
        id: true, 
        status: true, 
        customerId: true,
        budgetType: true,
        budgetAmount: true 
      }
    })

    if (!job) {
      throw new Error('Job not found')
    }

    if (job.status !== 'OPEN') {
      throw new Error('This job is no longer accepting bids')
    }

    if (job.customerId === session.user.id) {
      throw new Error('You cannot bid on your own job')
    }

    // Check for existing active bid
    const existingBid = await prisma.bid.findFirst({
      where: {
        jobId,
        workerId: session.user.id,
        status: 'PENDING'
      }
    })

    if (existingBid) {
      // Update existing bid
      const updatedBid = await prisma.bid.update({
        where: { id: existingBid.id },
        data: {
          amount: validatedData.amount,
          estimatedHours: validatedData.estimatedHours,
          message: validatedData.message,
          earliestStart: validatedData.earliestStart,
          updatedAt: new Date()
        }
      })

      revalidatePath(`/jobs/${jobId}`)
      return { success: true, bidId: updatedBid.id, message: 'Bid updated successfully' }
    } else {
      // Create new bid
      const newBid = await prisma.bid.create({
        data: {
          jobId,
          workerId: session.user.id,
          amount: validatedData.amount,
          estimatedHours: validatedData.estimatedHours,
          message: validatedData.message,
          earliestStart: validatedData.earliestStart,
          status: 'PENDING'
        }
      })

      revalidatePath(`/jobs/${jobId}`)
      return { success: true, bidId: newBid.id, message: 'Bid submitted successfully' }
    }
  } catch (error) {
    console.error('Bid submission error:', error)
    
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    
    return { success: false, error: 'Failed to submit bid' }
  }
}