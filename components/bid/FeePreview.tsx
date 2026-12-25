"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { calculatePlatformFee, calculateNetEarnings, formatCurrency } from "@/lib/validations/bid"

interface FeePreviewProps {
  amountCents: number
  estimatedHours?: number
  budgetType: "FIXED" | "HOURLY"
  className?: string
}

export function FeePreview({ amountCents, estimatedHours, budgetType, className }: FeePreviewProps) {
  const platformFee = calculatePlatformFee(amountCents)
  const netEarnings = calculateNetEarnings(amountCents)
  
  const totalAmount = budgetType === "HOURLY" && estimatedHours 
    ? amountCents * estimatedHours 
    : amountCents
  
  const totalPlatformFee = budgetType === "HOURLY" && estimatedHours
    ? calculatePlatformFee(totalAmount)
    : platformFee
    
  const totalNetEarnings = budgetType === "HOURLY" && estimatedHours
    ? calculateNetEarnings(totalAmount)
    : netEarnings

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          Earnings Breakdown
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info className="w-4 h-4 text-gray-400" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Platform fee covers payment processing, support, and protections</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {budgetType === "HOURLY" && estimatedHours && (
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
            <div className="flex justify-between text-sm">
              <span>{formatCurrency(amountCents)} × {estimatedHours} hours</span>
              <span className="font-medium">{formatCurrency(totalAmount)}</span>
            </div>
          </div>
        )}
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {budgetType === "HOURLY" && estimatedHours ? "Total amount" : "Your bid"}
            </span>
            <span className="font-medium">
              {formatCurrency(budgetType === "HOURLY" && estimatedHours ? totalAmount : amountCents)}
            </span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">Platform fee (5%)</span>
            <span className="text-red-600">
              -{formatCurrency(budgetType === "HOURLY" && estimatedHours ? totalPlatformFee : platformFee)}
            </span>
          </div>
          
          <Separator />
          
          <div className="flex justify-between">
            <span className="font-medium">You'll earn</span>
            <span className="font-bold text-green-600">
              {formatCurrency(budgetType === "HOURLY" && estimatedHours ? totalNetEarnings : netEarnings)}
            </span>
          </div>
        </div>
        
        <div className="text-xs text-gray-500 mt-3">
          <Badge variant="outline" className="text-xs">
            Payment protected by escrow
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}