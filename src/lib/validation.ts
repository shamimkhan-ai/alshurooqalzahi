import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email address").max(150),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s()-]*$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(3, "Please enter a subject").max(150),
  service: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please provide a few more details").max(4000),
  // Honeypot – must stay empty
  website: z.string().max(0).optional().or(z.literal("")),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const documentRequestSchema = z.object({
  template: z.enum(["letter", "quotation", "proposal", "purchase-order", "correspondence"]),
  reference: z.string().trim().min(1).max(60),
  date: z.string().optional(),
  recipientName: z.string().trim().max(150).optional().or(z.literal("")),
  recipientCompany: z.string().trim().max(150).optional().or(z.literal("")),
  recipientAddress: z.string().trim().max(400).optional().or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  body: z.string().trim().max(20000).optional().or(z.literal("")),
  signatoryName: z.string().trim().max(100).optional().or(z.literal("")),
  signatoryTitle: z.string().trim().max(100).optional().or(z.literal("")),
  currency: z.string().trim().max(5).default("AED"),
  lineItems: z
    .array(
      z.object({
        description: z.string().trim().min(1).max(300),
        qty: z.number().nonnegative(),
        unit: z.string().trim().max(20).default("Nos"),
        rate: z.number().nonnegative(),
      })
    )
    .max(200)
    .optional(),
  vatPercent: z.number().min(0).max(100).default(5),
  terms: z.string().trim().max(5000).optional().or(z.literal("")),
});
export type DocumentRequest = z.infer<typeof documentRequestSchema>;
