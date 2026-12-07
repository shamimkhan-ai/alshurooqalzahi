import { z } from "zod";

const url = z.string().trim().min(1).max(500);

export const serviceCreate = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(150),
  summary: z.string().trim().min(10).max(500),
  description: z.string().trim().min(10).max(5000),
  capabilities: z.array(z.string().trim().min(1).max(200)).default([]),
  activities: z.array(z.string().trim().min(1).max(200)).default([]),
  imageUrl: url.optional().nullable(),
  icon: z.string().trim().max(40).optional().nullable(),
  order: z.number().int().default(0),
  published: z.boolean().default(true),
});
export const serviceUpdate = serviceCreate.partial();

export const projectCreate = z.object({
  title: z.string().trim().min(2).max(150),
  category: z.string().trim().min(2).max(80),
  location: z.string().trim().max(150).optional().nullable(),
  client: z.string().trim().max(150).optional().nullable(),
  description: z.string().trim().max(1000).optional().nullable(),
  imageUrl: url,
  illustrative: z.boolean().default(true),
  order: z.number().int().default(0),
  published: z.boolean().default(true),
});
export const projectUpdate = projectCreate.partial();

export const bannerCreate = z.object({
  heading: z.string().trim().min(2).max(150),
  subtitle: z.string().trim().max(300).optional().nullable(),
  imageUrl: url,
  ctaLabel: z.string().trim().max(60).optional().nullable(),
  ctaHref: z.string().trim().max(300).optional().nullable(),
  order: z.number().int().default(0),
  active: z.boolean().default(true),
});
export const bannerUpdate = bannerCreate.partial();

export const documentCreate = z.object({
  title: z.string().trim().min(2).max(150),
  type: z.enum(["COMPANY_PROFILE", "LETTERHEAD", "BROCHURE", "CERTIFICATE", "OTHER"]).default("OTHER"),
  fileUrl: url,
  mimeType: z.string().trim().max(120).nullish().transform((v) => v || "application/pdf"),
  sizeBytes: z.number().int().nonnegative().nullish().transform((v) => v ?? 0),
  public: z.boolean().default(true),
});
export const documentUpdate = documentCreate.partial();

export const settingsUpdate = z.record(z.string().max(60), z.string().max(2000));

export const enquiryUpdate = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "CLOSED", "SPAM"]).optional(),
  notes: z.string().max(5000).optional().nullable(),
});

export const userCreate = z.object({
  email: z.string().email().max(150),
  name: z.string().trim().min(2).max(100),
  password: z.string().min(10).max(200),
  role: z.enum(["ADMIN", "EDITOR", "VIEWER"]).default("EDITOR"),
});
export const userUpdate = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  password: z.string().min(10).max(200).optional(),
  role: z.enum(["ADMIN", "EDITOR", "VIEWER"]).optional(),
  active: z.boolean().optional(),
});
