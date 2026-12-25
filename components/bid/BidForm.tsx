"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  DollarSign, 
  Clock, 
  Calendar, 
  MessageSquare, 
  AlertCircle,
  HelpCircle,
  Loader2,
  CheckCircle
} from "lucide-react"
import { bidSchema, type BidInput } from "@/lib/validations/bid"
import { FeePreview } from "./FeePreview"
import { HelpDrawer } from "./HelpDrawer"
import { UploadInput } from "@/components/shared/UploadInput"
import { toast } from "sonner"

interface BidFormProps {
  job: {
    id: string
    title: string
    budget?: number
    budgetType: "FIXED" | "HOURLY"
    status: string
  }
  existingBid?: {
    id: string
    amount: number
    estimatedHours?: number
    message: string
    earliestStart?: Date
    attachments: string[]
  }
  onSubmit: (data: BidInput) => Promise<void>
  className?: string
}

export function BidForm({ job, existingBid, onSubmit, className }: BidFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [optimisticBid, setOptimisticBid] = useState<BidInput | null>(null)

  const form = useForm<BidInput>({
    resolver: zodResolver(bidSchema),
    defaultValues: {
      amount: existingBid?.amount || undefined,
      estimatedHours: existingBid?.estimatedHours || undefined,
      message: existingBid?.message || "",
      earliestStart: existingBid?.earliestStart || undefined,
      attachments: existingBid?.attachments || []
    }
  })

  const { register, handleSubmit, watch, setValue, formState: { errors } } = form
  const watchedAmount = watch("amount")
  const watchedHours = watch("estimatedHours")
  const watchedAttachments = watch("attachments") || []

  const handleFormSubmit = async (data: BidInput) => {
    if (job.status !== "OPEN") {
      toast.error("This job is no longer accepting bids")
      return
    }

    setIsSubmitting(true)
    setOptimisticBid(data)

    try {
      await onSubmit(data)
      toast.success(
        existingBid ? "Bid updated successfully!" : "Bid submitted successfully!",
        {
          action: {
            label: "View Job",
            onClick: () => window.location.href = `/jobs/${job.id}`
          }
        }
      )
    } catch (error: any) {
      setOptimisticBid(null)
      toast.error(error.message || "Failed to submit bid")
      
      // Focus first invalid field
      const firstError = Object.keys(errors)[0] as keyof BidInput
      if (firstError) {
        const element = document.querySelector(`[name="${firstError}"]`) as HTMLElement
        element?.focus()
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const fillSampleBid = () => {
    const sampleData = {
      amount: job.budgetType === "HOURLY" ? 45 : (job.budget ? job.budget * 0.9 : 150),
      estimatedHours: job.budgetType === "HOURLY" ? 3 : undefined,
      message: `Hi! I'm experienced with similar ${job.title.toLowerCase()} projects and can start within 2 days. I have all necessary tools and offer quality work with attention to detail. Happy to discuss any questions you might have!`,
      earliestStart: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) // 2 days from now
    }
    
    Object.entries(sampleData).forEach(([key, value]) => {
      setValue(key as keyof BidInput, value)
    })
    
    toast.success("Sample bid filled in - customize it to make it your own!")
  }

  // Show job closed banner if status changed
  if (job.status !== "OPEN") {
    return (
      <Alert className={className}>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          This job is no longer accepting new bids. Status: {job.status}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              {existingBid ? "Update Your Bid" : "Submit Your Bid"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {job.budgetType === "FIXED" ? "Fixed price project" : "Hourly project"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowHelp(true)}
            >
              <HelpCircle className="w-4 h-4 mr-1" />
              Help
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={fillSampleBid}
            >
              Try Sample
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bid Amount */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Your {job.budgetType === "FIXED" ? "Total" : "Hourly"} Price
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="amount">
                    Amount {job.budgetType === "HOURLY" && "(per hour)"} *
                  </Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      min="1"
                      placeholder={job.budgetType === "FIXED" ? "Enter total price" : "Enter hourly rate"}
                      className="pl-10"
                      {...register("amount", { valueAsNumber: true })}
                      aria-invalid={errors.amount ? "true" : "false"}
                      aria-describedby={errors.amount ? "amount-error" : undefined}
                    />
                  </div>
                  {errors.amount && (
                    <p id="amount-error" className="text-sm text-red-600 mt-1">
                      {errors.amount.message}
                    </p>
                  )}
                  {job.budget && watchedAmount && (
                    <div className="mt-2 text-sm">
                      {watchedAmount > job.budget ? (
                        <span className="text-amber-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Above client's budget of ${job.budget}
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

                {job.budgetType === "HOURLY" && (
                  <div>
                    <Label htmlFor="estimatedHours">Estimated Hours</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="estimatedHours"
                        type="number"
                        step="0.5"
                        min="0.5"
                        placeholder="How many hours will this take?"
                        className="pl-10"
                        {...register("estimatedHours", { valueAsNumber: true })}
                        aria-invalid={errors.estimatedHours ? "true" : "false"}
                        aria-describedby={errors.estimatedHours ? "hours-error" : undefined}
                      />
                    </div>
                    {errors.estimatedHours && (
                      <p id="hours-error" className="text-sm text-red-600 mt-1">
                        {errors.estimatedHours.message}
                      </p>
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
                  Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="earliestStart">Earliest Start Date</Label>
                  <Input
                    id="earliestStart"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    {...register("earliestStart", { valueAsDate: true })}
                    aria-invalid={errors.earliestStart ? "true" : "false"}
                    aria-describedby={errors.earliestStart ? "start-error" : undefined}
                  />
                  {errors.earliestStart && (
                    <p id="start-error" className="text-sm text-red-600 mt-1">
                      {errors.earliestStart.message}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Message */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Your Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="message">
                    Tell the client why you're the right person for this job *
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Mention your relevant experience, tools you have, similar projects you've completed, and any questions about the job..."
                    rows={5}
                    {...register("message")}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "message-error message-hint" : "message-hint"}
                  />
                  <div id="message-hint" className="text-xs text-gray-500 mt-1">
                    Short and specific wins: mention tools, similar jobs, and earliest start time
                  </div>
                  {errors.message && (
                    <p id="message-error" className="text-sm text-red-600 mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Attachments */}
            <Card>
              <CardHeader>
                <CardTitle>Attachments (Optional)</CardTitle>
              </CardHeader>
              <CardContent>
                <UploadInput
                  value={watchedAttachments}
                  onChange={(files) => setValue("attachments", files)}
                  maxFiles={3}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Fee Preview */}
            {watchedAmount && watchedAmount > 0 && (
              <FeePreview
                amountCents={Math.round(watchedAmount * 100)}
                estimatedHours={watchedHours}
                budgetType={job.budgetType}
              />
            )}

            {/* Terms */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Terms & Conditions</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-gray-600 dark:text-gray-400 space-y-2">
                <p>• Payment is held in escrow until work is completed</p>
                <p>• You can edit your bid until it's accepted</p>
                <p>• Platform fee is deducted from your earnings</p>
                <p>• Communicate only through the platform</p>
                <p>• Complete work as described to avoid disputes</p>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting || !watchedAmount}
            >
              {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {existingBid ? "Update Bid" : "Submit Bid"}
            </Button>

            {optimisticBid && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Bid submitted! Redirecting to job page...
                </AlertDescription>
              </Alert>
            )}
          </div>
        </div>
      </form>

      {/* Help Drawer */}
      <HelpDrawer isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  )
}