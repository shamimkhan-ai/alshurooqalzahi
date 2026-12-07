import { prisma } from "@/lib/prisma";
import { audit, json, parseBody } from "@/lib/admin-api";
import { requireRole } from "@/lib/auth";
import { documentRequestSchema } from "@/lib/validation";
import { generateDocument } from "@/lib/documents";
import { getSettings } from "@/lib/content";

export const runtime = "nodejs";

/** Generates a .docx on the official letterhead. ADMIN or EDITOR only. */
export async function POST(req: Request) {
  const { session, error } = await requireRole("EDITOR");
  if (error) return error;
  const parsed = await parseBody(req, documentRequestSchema);
  if (parsed.error) return parsed.error;

  const settings = await getSettings();
  const buffer = await generateDocument(parsed.data, settings);
  const safeRef = parsed.data.reference.replace(/[^A-Za-z0-9-_]+/g, "-");
  const fileName = `${parsed.data.template}-${safeRef}.docx`;

  try {
    const row = await prisma.generatedDocument.create({
      data: { template: parsed.data.template, reference: parsed.data.reference, recipient: parsed.data.recipientCompany || parsed.data.recipientName || null, subject: parsed.data.subject || null, createdBy: session!.user.id },
    });
    await audit(session!.user.id, "generate", "document", row.id, { template: parsed.data.template });
  } catch (e) {
    console.warn("[generate-document] log failed", (e as Error).message);
  }

  return new Response(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "content-type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "content-disposition": `attachment; filename="${fileName}"`,
      "cache-control": "no-store",
    },
  });
}
