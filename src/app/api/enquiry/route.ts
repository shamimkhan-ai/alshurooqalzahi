import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { enquirySchema } from "@/lib/validation";
import { sendEnquiryNotification } from "@/lib/mail";

export const runtime = "nodejs";

/** Simple in-memory rate limiter (per instance). Use Redis/Upstash for multi-instance deployments. */
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true }); // honeypot – silently accept

  const ipHash = createHash("sha256").update(ip + (process.env.NEXTAUTH_SECRET ?? "")).digest("hex").slice(0, 32);
  let id = `local-${Date.now()}`;

  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const row = await prisma.enquiry.create({
        data: {
          name: parsed.data.name,
          company: parsed.data.company || null,
          email: parsed.data.email,
          phone: parsed.data.phone || null,
          subject: parsed.data.subject,
          service: parsed.data.service || null,
          message: parsed.data.message,
          ipHash,
        },
      });
      id = row.id;
    } catch (e) {
      console.error("[enquiry] db error", e);
    }
  }

  try {
    await sendEnquiryNotification(parsed.data, id);
  } catch (e) {
    console.error("[enquiry] mail error", e);
    if (!process.env.DATABASE_URL) return NextResponse.json({ error: "Unable to send enquiry right now." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id });
}
