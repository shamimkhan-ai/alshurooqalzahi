import { prisma } from "@/lib/prisma";
import { json } from "@/lib/admin-api";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { error } = await requireRole("VIEWER");
  if (error) return error;
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const take = 25;
  const where = status ? { status: status as never } : {};
  const [rows, total] = await Promise.all([
    prisma.enquiry.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * take, take }),
    prisma.enquiry.count({ where }),
  ]);
  return json({ rows, total, page, pages: Math.ceil(total / take) });
}
