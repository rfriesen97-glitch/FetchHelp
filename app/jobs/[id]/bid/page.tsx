"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowLeft, 
  DollarSign, 
  Clock, 
  Calendar, 
  MessageSquare, 
  AlertCircle,
  CheckCircle,
  Loader2,
  Star,
  Shield,
  MapPin,
  User
} from "lucide-react"
import { toast } from "sonner"

// Validation schema
const bidSchema = z.object({
  amount: z.number().min(1, "Amount must be at least $1").max(100000, "Amount cannot exceed $100,000"),
  estimatedHours: z.number().min(0.5, "Minimum 0.5 hours").max(1000, "Maximum 1000 hours").optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000, "Message too long"),
  earliestStart: z.string().optional()
})

type BidFormData = z.infer<typeof bidSchema>

// Mock job data
const mockJob = {
  id: "1",
  title: "Fix leaky kitchen faucet",
  description: "My kitchen faucet has been dripping for weeks and it's getting worse. Need someone experienced with plumbing to fix it quickly.",
  budget: 150,
  budgetType: "FIXED" as const,
  location: "San Francisco, CA",
  desiredDate: new Date("2024-02-15"),
  status: "OPEN",
  category: { name: "Handyman" },
  poster: {
    name: "Alice Johnson",
    averageRating: 4.8,
    totalReviews: 12
  },
  _count: { bids: 8 }
}

export default function PlaceBidPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<BidFormData>({
    resolver: zodResolver(bidSchema),
    defaultValues: {
      amount: undefined,
      estimatedHours: undefined,
      message: "",
      earliestStart: ""
    }
  })

  const { register, handleSubmit, watch, formState: { errors } } = form
  const watchedAmount = watch("amount")
  const watchedHours = watch("estimatedHours")

  // Calculate platform fee (5%)
  const platformFee = watchedAmount ? Math.max(1, watchedAmount * 0.05) : 0
  const netEarnings = watchedAmount ? watchedAmount - platformFee : 0

  const onSubmit = async (data: BidFormData) => {
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success("Bid submitted successfully!", {
        description: "The customer will be notified of your bid.",
        action: {
          label: "View Job",
          onClick: () => router.push(`/jobs/${params.id}`)
        }
      })
      
      router.push(`/jobs/${params.id}`)
    } catch (error) {
      toast.error("Failed to submit bid", {
        description: "Please try again or contact support if the problem persists."
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const fillSampleBid = () => {
    form.setValue("amount", 135)
    form.setValue("estimatedHours", mockJob.budgetType === "HOURLY" ? 2 : undefined)
    form.setValue("message", "Hi! I'm an experienced plumber with 8+ years in the trade. I have all the necessary tools and can start within 2 days. I've completed similar faucet repairs and offer a 30-day warranty on my work. Happy to answer any questions!")
    form.setValue("earliestStart", new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
    
    toast.success("Sample bid filled in - customize it to make it your own!")
  }

  if (!session || session.user.role !== "WORKER") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Alert className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            You must be logged in as a worker to place bids.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link href={`/jobs/${params.id}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Job
            </Button>
          </Link>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Place Your Bid</h1>
              <p className="text-gray-600 mt-1">Submit a competitive proposal for this job</p>
            </div>
            <Button variant="outline" onClick={fillSampleBid}>
              Try Sample Bid
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Job Summary */}
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{mockJob.category.name}</Badge>
                        <Badge variant="default">{mockJob.status}</Badge>
                      </div>
                      <CardTitle className="text-xl">{mockJob.title}</CardTitle>
                      <p className="text-gray-600 mt-2">{mockJob.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-2xl font-bold text-green-600">
                        ${mockJob.budget}
                        {mockJob.budgetType === "HOURLY" && <span className="text-sm">/hr</span>}
                      </div>
                      <div className="text-sm text-gray-500">{mockJob._count.bids} bids</div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Bid Amount */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Your Bid Amount
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="amount">
                      {mockJob.budgetType === "FIXED" ? "Total Price" : "Hourly Rate"} *
                    </Label>
                    <div className="relative mt-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        placeholder={mockJob.budgetType === "FIXED" ? "Enter total price" : "Enter hourly rate"}
                        className="pl-10"
                        {...register("amount", { valueAsNumber: true })}
                      />
                    </div>
                    {errors.amount && (
                      <p className="text-sm text-red-600 mt-1">{errors.amount.message}</p>
                    )}
                    {watchedAmount && (
                      <div className="mt-2 text-sm">
                        {watchedAmount > mockJob.budget ? (
                          <span className="text-amber-600 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Above client's budget of ${mockJob.budget}
                          </span>
                        ) : (
                          <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            Within client's budget
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {mockJob.budgetType === "HOURLY" && (
                    <div>
                      <Label htmlFor="estimatedHours">Estimated Hours</Label>
                      <div className="relative mt-1">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="estimatedHours"
                          type="number"
                          step="0.5"
                          placeholder="How many hours will this take?"
                          className="pl-10"
                          {...register("estimatedHours", { valueAsNumber: true })}
                        />
                      </div>
                      {errors.estimatedHours && (
                        <p className="text-sm text-red-600 mt-1">{errors.estimatedHours.message}</p>
                      )}
                      {watchedHours && watchedAmount && (
                        <div className="mt-2 text-sm text-gray-600">
                          Total estimated: ${(watchedHours * watchedAmount).toFixed(2)}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    When Can You Start?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="earliestStart">Earliest Start Date</Label>
                    <Input
                      id="earliestStart"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      className="mt-1"
                      {...register("earliestStart")}
                    />
                    {errors.earliestStart && (
                      <p className="text-sm text-red-600 mt-1">{errors.earliestStart.message}</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Message */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Your Proposal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="message">
                      Why are you the right person for this job? *
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Mention your relevant experience, tools you have, similar projects you've completed, and any questions about the job..."
                      rows={5}
                      className="mt-1"
                      {...register("message")}
                    />
                    <div className="flex justify-between items-center mt-2">
                      {errors.message && (
                        <p className="text-sm text-red-600">{errors.message.message}</p>
                      )}
                      <p className="text-xs text-gray-500 ml-auto">
                        {watch("message")?.length || 0}/1000 characters
                      </p>
                    </div>
                    <div className="mt-2 text-xs text-gray-500">
                      💡 Tip: Short, specific messages win more jobs. Mention your tools, similar work, and availability.
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isSubmitting ? "Submitting Bid..." : "Submit Bid"}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Earnings Preview */}
            {watchedAmount && watchedAmount > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Earnings Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Your bid</span>
                    <span className="font-medium">${watchedAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform fee (5%)</span>
                    <span className="text-red-600">-${platformFee.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="font-medium">You'll earn</span>
                    <span className="font-bold text-green-600">${netEarnings.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Payment is held securely until work is completed
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Job Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Job Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{mockJob.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>Needed by {mockJob.desiredDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-gray-400" />
                  <span>{mockJob.poster.name}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs">{mockJob.poster.averageRating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">💡 Bidding Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Be specific about your relevant experience</li>
                  <li>• Mention tools and materials you have</li>
                  <li>• Include your earliest available start date</li>
                  <li>• Ask clarifying questions if needed</li>
                  <li>• Keep your message professional and friendly</li>
                </ul>
              </CardContent>
            </Card>

            {/* Safety */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  Stay Safe
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Always communicate through the platform</li>
                  <li>• Payment is held securely in escrow</li>
                  <li>• Report any suspicious activity</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}