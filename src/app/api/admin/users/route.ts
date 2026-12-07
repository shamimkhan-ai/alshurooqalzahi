import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { audit, json, parseBody } from "@/lib/admin-api";
import { requireRole } from "@/lib/auth";
import { userCreate, userUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const select = { id: true, email: true, name: true, role: true, active: true, createdAt: true };

export async function GET() {
  const { error } = await requireRole("ADMIN");
  if (error) return error;
  return json(await prisma.user.findMany({ select, orderBy: { createdAt: "asc" } }));
}

export async function POST(req: Request) {
  const { session, error } = await requireRole("ADMIN");
  if (error) return error;
  const parsed = await parseBody(req, userCreate);
  if (parsed.error) return parsed.error;
  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const user = await prisma.user.create({ data: { email: parsed.data.email.toLowerCase(), name: parsed.data.name, role: parsed.data.role, passwordHash }, select });
  await audit(session!.user.id, "create", "user", user.id);
  return json(user, 201);
}

export async function PATCH(req: Request) {
  const { session, error } = await requireRole("ADMIN");
  if (error) return error;
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return json({ error: "id required" }, 400);
  const parsed = await parseBody(req, userUpdate);
  if (parsed.error) return parsed.error;
  const { password, ...rest } = parsed.data;
  const data = { ...rest, ...(password ? { passwordHash: await bcrypt.hash(password, 12) } : {}) };
  const user = await prisma.user.update({ where: { id }, data, select });
  await audit(session!.user.id, "update", "user", id);
  return json(user);
}
