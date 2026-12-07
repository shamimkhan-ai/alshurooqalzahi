import { prisma } from "@/lib/prisma";
import { audit, json, parseBody } from "@/lib/admin-api";
import { requireRole } from "@/lib/auth";
import { settingsUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";

const ALLOWED = new Set(["companyName", "email", "website", "phone", "mobile", "whatsapp", "address", "poBox", "crNumber", "vatNumber", "mapEmbedUrl", "mapLat", "mapLng", "intro"]);

export async function GET() {
  const { error } = await requireRole("VIEWER");
  if (error) return error;
  const rows = await prisma.siteSetting.findMany();
  return json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
}

export async function PUT(req: Request) {
  const { session, error } = await requireRole("ADMIN");
  if (error) return error;
  const parsed = await parseBody(req, settingsUpdate);
  if (parsed.error) return parsed.error;
  const entries = Object.entries(parsed.data).filter(([k]) => ALLOWED.has(k));
  await prisma.$transaction(entries.map(([key, value]) => prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } })));
  await audit(session!.user.id, "update", "settings", undefined, Object.keys(parsed.data));
  return json({ ok: true, updated: entries.length });
}
