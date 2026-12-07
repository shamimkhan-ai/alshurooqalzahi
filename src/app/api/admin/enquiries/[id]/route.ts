import { prisma } from "@/lib/prisma";
import { audit, json, parseBody } from "@/lib/admin-api";
import { requireRole } from "@/lib/auth";
import { enquiryUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireRole("VIEWER");
  if (error) return error;
  const row = await prisma.enquiry.findUnique({ where: { id: params.id } });
  return row ? json(row) : json({ error: "Not found" }, 404);
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const { session, error } = await requireRole("EDITOR");
  if (error) return error;
  const parsed = await parseBody(req, enquiryUpdate);
  if (parsed.error) return parsed.error;
  const row = await prisma.enquiry.update({ where: { id: params.id }, data: parsed.data });
  await audit(session!.user.id, "update", "enquiry", params.id, parsed.data);
  return json(row);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { session, error } = await requireRole("ADMIN");
  if (error) return error;
  await prisma.enquiry.delete({ where: { id: params.id } });
  await audit(session!.user.id, "delete", "enquiry", params.id);
  return json({ ok: true });
}
