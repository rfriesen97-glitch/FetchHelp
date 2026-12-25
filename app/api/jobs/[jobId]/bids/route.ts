import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { bidSchema } from "@/lib/validations/bid"
import { z } from "zod"

export async function POST(
  request: NextRequest,
  { params }: { params: { jobId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      )
    }

    if (session.user.role !== "WORKER") {
      return NextResponse.json(
        { error: "Only workers can place bids" },
        { status: 403 }
      )
    }

    const body = await request.json()
    const validatedData = bidSchema.parse(body)

    // Check if job exists and is open
    const job = await prisma.job.findUnique({
      where: { id: params.jobId },
      include: { poster: true }
    })

    if (!job) {
      return NextResponse.json(
        { error: "Job not found" },
        { status: 404 }
      )
    }

    if (job.status !== "OPEN") {
      return NextResponse.json(
        { error: "Job is no longer accepting bids" },
        { status: 409 }
      )
    }

    // Check if worker is trying to bid on their own job
    if (job.posterId === session.user.id) {
      return NextResponse.json(
        { error: "Cannot bid on your own job" },
        { status: 403 }
      )
    }

    // Check for existing active bid
    const existingBid = await prisma.bid.findUnique({
      where: {
        jobId_bidderId: {
          jobId: params.jobId,
          bidderId: session.user.id
        }
      }
    })

    if (existingBid && existingBid.status === "PENDING") {
      return NextResponse.json(
        { error: "You already have an active bid on this job" },
        { status: 409 }
      )
    }

    // Create the bid
    const bid = await prisma.bid.create({
      data: {
        ...validatedData,
        jobId: params.jobId,
        bidderId: session.user.id,
        status: "PENDING"
      },
      include: {
        bidder: {
          select: {
            id: true,
            name: true,
            image: true,
            averageRating: true,
            totalReviews: true,
            reliabilityScore: true
          }
        }
      }
    })

    // TODO: Send notification to job poster
    // await createNotification({
    //   userId: job.posterId,
    //   type: "NEW_BID",
    //   title: "New bid received",
    //   message: `${bid.bidder.name} placed a bid on your job "${job.title}"`,
    //   actionUrl: `/jobs/${job.id}`
    // })

    return NextResponse.json(
      {
        id: bid.id,
        status: bid.status,
        createdAt: bid.createdAt
      },
      { status: 201 }
    )

  } catch (error: any) {
    console.error("Bid creation error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: "Validation failed",
          fieldErrors: error.flatten().fieldErrors
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { jobId: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      )
    }

    // Get user's bid for this job
    const bid = await prisma.bid.findUnique({
      where: {
        jobId_bidderId: {
          jobId: params.jobId,
          bidderId: session.user.id
        }
      }
    })

    return NextResponse.json({ bid })

  } catch (error: any) {
    console.error("Bid fetch error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}