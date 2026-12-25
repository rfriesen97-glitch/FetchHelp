import { z } from "zod"

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["CUSTOMER", "WORKER"]),
  phone: z.string().optional(),
  location: z.string().optional(),
})

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
})

export const jobSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  categoryId: z.string().min(1, "Category is required"),
  budget: z.number().positive("Budget must be positive").optional(),
  budgetType: z.enum(["FIXED", "HOURLY"]),
  location: z.string().optional(),
  address: z.string().optional(),
  isRemote: z.boolean().default(false),
  desiredDate: z.date().optional(),
})

export const bidSchema = z.object({
  amount: z.number().positive("Amount must be positive"),
  estimatedHours: z.number().positive().optional(),
  message: z.string().optional(),
  earliestStart: z.date().optional(),
})

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
})

// Fix: Add missing form validation schemas
export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().optional(),
  hourlyRate: z.number().positive().optional(),
  workRadius: z.number().positive().optional(),
  categories: z.array(z.string()).optional(),
})

export const messageSchema = z.object({
  content: z.string().min(1, "Message cannot be empty"),
  type: z.enum(["TEXT", "IMAGE", "FILE", "SYSTEM"]).default("TEXT"),
  attachments: z.array(z.string()).optional(),
})

export type SignUpInput = z.infer<typeof signUpSchema>
export type SignInInput = z.infer<typeof signInSchema>
export type JobInput = z.infer<typeof jobSchema>
export type BidInput = z.infer<typeof bidSchema>
export type ReviewInput = z.infer<typeof reviewSchema>
export type ProfileInput = z.infer<typeof profileSchema>
export type MessageInput = z.infer<typeof messageSchema>