import { z } from "zod"

export const bidSchema = z.object({
  amount: z.number()
    .positive("Amount must be positive")
    .min(1, "Minimum bid is $1")
    .max(100000, "Maximum bid is $100,000"),
  estimatedHours: z.number()
    .positive("Estimated hours must be positive")
    .min(0.5, "Minimum 0.5 hours")
    .max(1000, "Maximum 1000 hours")
    .optional(),
  message: z.string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
  earliestStart: z.date()
    .min(new Date(), "Start date cannot be in the past")
    .optional(),
  attachments: z.array(z.string().url()).max(3, "Maximum 3 attachments").optional()
})

export const bidUpdateSchema = bidSchema.partial().extend({
  id: z.string().cuid()
})

export type BidInput = z.infer<typeof bidSchema>
export type BidUpdateInput = z.infer<typeof bidUpdateSchema>

// Fee calculation utilities
export function calculatePlatformFee(amountCents: number): number {
  // 5% platform fee with $1 minimum
  return Math.max(100, Math.round(amountCents * 0.05))
}

export function calculateNetEarnings(amountCents: number): number {
  return amountCents - calculatePlatformFee(amountCents)
}

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(cents / 100)
}