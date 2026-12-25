"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { 
  DollarSign, 
  Clock, 
  Calendar, 
  MessageSquare, 
  AlertCircle,
  Lightbulb,
  CheckCircle
} from "lucide-react"
import { bidSchema, type BidInput } from "@/lib/validations"

interface BidDrawerProps {
  job: {
    id: string
    title: string
    budget?: number
    budgetType: "FIXED" | "HOURLY"
    category: {
      name: string
    }
  }
  isOpen: boolean
  onClose: () => void
  onSubmit: (bidData: BidInput) => void
}

export function BidDrawer({ job, isOpen, onClose, onSubmit }: BidDrawerProps) {
  const [formData, setFormData] = useState<Partial<BidInput>>({
    amount: undefined,
    estimatedHours: undefined,
    message: "",
    earliestStart: undefined
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      const validatedData = bidSchema.parse({
        ...formData,
        earliestStart: formData.earliestStart ? new Date(formData.earliestStart) : undefined
      })

      await onSubmit(validatedData)
      onClose()
    } catch (err: any) {
      setError(err.message || "Failed to submit bid")
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = formData.amount && formData.amount > 0 && formData.message

  const bidTips = [
    "Be specific about your experience with similar jobs",
    "Mention your earliest available start date",
    "Include any relevant certifications or tools you have",
    "Ask clarifying questions if needed",
    "Keep your message professional and friendly"
  ]

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>Place Your Bid</SheetTitle>
          <SheetDescription>
            Submit a competitive bid for this {job.category.name.toLowerCase()} job
          </SheetDescription>
        </SheetHeader>

        {/* Job Summary */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">{job.title}</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{job.category.name}</Badge>
              {job.budget && (
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Budget: ${job.budget}{job.budgetType === "HOURLY" ? "/hr" : ""}
                </div>
              )}
            </div>
          </CardHeader>
        </Card>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Bid Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">
              Your Bid Amount *
              {job.budgetType === "HOURLY" && (
                <span className="text-sm text-gray-500 ml-1">(per hour)</span>
              )}
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="1"
                placeholder={job.budgetType === "FIXED" ? "Total amount" : "Hourly rate"}
                className="pl-10"
                value={formData.amount || ""}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  amount: e.target.value ? parseFloat(e.target.value) : undefined 
                })}
                required
              />
            </div>
            {job.budget && formData.amount && (
              <div className="text-sm">
                {formData.amount > job.budget ? (
                  <span className="text-amber-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Above client's budget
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

          {/* Estimated Hours */}
          {job.budgetType === "HOURLY" && (
            <div className="space-y-2">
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
                  value={formData.estimatedHours || ""}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    estimatedHours: e.target.value ? parseFloat(e.target.value) : undefined 
                  })}
                />
              </div>
              {formData.estimatedHours && formData.amount && (
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Total estimated cost: ${(formData.estimatedHours * formData.amount).toFixed(2)}
                </div>
              )}
            </div>
          )}

          {/* Earliest Start Date */}
          <div className="space-y-2">
            <Label htmlFor="earliestStart">Earliest Start Date</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                id="earliestStart"
                type="date"
                className="pl-10"
                min={new Date().toISOString().split('T')[0]}
                value={formData.earliestStart ? new Date(formData.earliestStart).toISOString().split('T')[0] : ""}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  earliestStart: e.target.value ? new Date(e.target.value) : undefined 
                })}
              />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">
              Your Message *
              <span className="text-sm text-gray-500 ml-1">(This helps you stand out)</span>
            </Label>
            <Textarea
              id="message"
              placeholder="Tell the client why you're the right person for this job. Mention your relevant experience, tools you have, and any questions about the project..."
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
            />
            <div className="text-xs text-gray-500">
              {formData.message.length}/500 characters
            </div>
          </div>

          {/* Bid Tips */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-500" />
                Tips for a winning bid
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                {bidTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? "Submitting..." : "Submit Bid"}
            </Button>
          </div>
        </form>

        {/* Footer Note */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-xs text-blue-800 dark:text-blue-200">
            <strong>Note:</strong> Your bid is a commitment. If accepted, you'll be expected to complete the work as described. You can edit or withdraw your bid until it's accepted.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}