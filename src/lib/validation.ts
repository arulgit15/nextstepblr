import { z } from "zod";

export const leadSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(
      (val) => !val || /^[0-9+\-\s()]{7,25}$/.test(val),
      "Please enter a valid phone number"
    )
    .optional()
    .default(""),
  company: z.string().trim().max(120).optional().default(""),
  serviceInterest: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().max(2500).optional().default(""),
  source: z.string().trim().max(50).optional().default("modal"),
  website_hp: z.string().max(0).optional(), // Honeypot spam trap
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(180),
  source: z.string().trim().max(50).optional().default("footer"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const leadUpdateSchema = z.object({
  status: z
    .enum(["New", "Contacted", "Qualified", "Closed", "Not Interested"])
    .optional(),
  internalNotes: z.string().max(4000).optional(),
});
