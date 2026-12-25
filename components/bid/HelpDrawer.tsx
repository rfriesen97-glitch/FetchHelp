"use client"

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Lightbulb, 
  Shield, 
  Target, 
  Clock, 
  Star, 
  MessageSquare,
  DollarSign,
  CheckCircle
} from "lucide-react"

interface HelpDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function HelpDrawer({ isOpen, onClose }: HelpDrawerProps) {
  const biddingTips = [
    {
      icon: Target,
      title: "Be Specific",
      description: "Mention relevant experience, tools you have, and similar jobs you've completed."
    },
    {
      icon: Clock,
      title: "Show Availability",
      description: "Include your earliest start date and estimated completion time."
    },
    {
      icon: MessageSquare,
      title: "Ask Questions",
      description: "Show you understand the job by asking clarifying questions if needed."
    },
    {
      icon: Star,
      title: "Highlight Quality",
      description: "Mention any certifications, warranties, or guarantees you offer."
    }
  ]

  const safetyTips = [
    "Always communicate through the platform",
    "Don't share personal contact information in your bid",
    "Be honest about your skills and availability",
    "Report any suspicious job postings",
    "Payment is held in escrow until work is completed"
  ]

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle>Bidding Help</SheetTitle>
          <SheetDescription>
            Tips to create winning bids and stay safe
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6">
          {/* How Bidding Works */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-blue-600" />
                How Bidding Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                  1
                </div>
                <div>
                  <p className="font-medium">Submit Your Bid</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Include your price, timeline, and a compelling message
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                  2
                </div>
                <div>
                  <p className="font-medium">Customer Reviews</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    They'll compare bids based on price, experience, and ratings
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-sm font-medium text-green-600">
                  3
                </div>
                <div>
                  <p className="font-medium">Get Awarded</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    If selected, payment is held in escrow and you can start work
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips to Win */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-600" />
                Tips to Win More Jobs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {biddingTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center">
                      <tip.icon className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div>
                      <p className="font-medium">{tip.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Safety Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Safety Guidelines
              </CardTitle>
              <CardDescription>
                Stay safe while bidding on jobs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {safetyTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Sample Message */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Sample Winning Message</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg text-sm">
                <p className="italic">
                  "Hi! I'm a licensed plumber with 8+ years experience fixing similar faucet issues. 
                  I have all necessary tools and can start tomorrow morning. I've completed 50+ plumbing 
                  jobs on this platform with a 4.9-star rating. The job should take 1-2 hours and 
                  I offer a 30-day warranty on all work. Happy to answer any questions!"
                </p>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                This message works because it shows experience, availability, social proof, and builds trust.
              </div>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  )
}