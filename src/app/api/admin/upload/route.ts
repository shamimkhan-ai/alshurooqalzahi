import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { audit, json } from "@/lib/admin-api";
import { requireRole } from "@/lib/auth";

export const runtime = "nodejs";

const IMAGE_TYPES: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/svg+xml": ".svg" };
const DOC_TYPES: Record<string, string> = {
  "application/pdf": ".pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
};

/**
 * Multipart upload: field `file` (required), `kind` = image | document, `alt`, `tags`.
 * Files are stored under UPLOAD_DIR (default public/uploads) and served statically.
 * For serverless/multi-instance deployments swap the fs write for S3/Blob storage.
 */
export async function POST(req: Request) {
  const { session, error } = await requireRole("EDITOR");
  if (error) return error;

  const form = await req.formData();
  const file = form.get("file");
  const kind = String(form.get("kind") ?? "image");
  if (!(file instanceof File)) return json({ error: "No file supplied" }, 400);

  const allowed = kind === "document" ? DOC_TYPES : IMAGE_TYPES;
  const ext = allowed[file.type];
  if (!ext) return json({ error: `Unsupported file type: ${file.type}` }, 415);

  const maxBytes = Number(process.env.MAX_UPLOAD_MB ?? 10) * 1024 * 1024;
  if (file.size > maxBytes) return json({ error: `File exceeds ${process.env.MAX_UPLOAD_MB ?? 10} MB` }, 413);

  const uploadDir = path.resolve(process.cwd(), process.env.UPLOAD_DIR ?? "./public/uploads", kind === "document" ? "documents" : "images");
  await fs.mkdir(uploadDir, { recursive: true });
  const safeBase = path.parse(file.name).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "file";
  const fileName = `${safeBase}-${randomUUID().slice(0, 8)}${ext}`;
  await fs.writeFile(path.join(uploadDir, fileName), Buffer.from(await file.arrayBuffer()));

  const publicRoot = (process.env.UPLOAD_DIR ?? "./public/uploads").replace(/^\.?\/?public/, "") || "/uploads";
  const fileUrl = `${publicRoot}/${kind === "document" ? "documents" : "images"}/${fileName}`.replace(/\/+/g, "/");

  if (kind === "image") {
    const asset = await prisma.mediaAsset.create({
      data: { fileUrl, alt: String(form.get("alt") ?? safeBase), sizeBytes: file.size, tags: String(form.get("tags") ?? "").split(",").map((t) => t.trim()).filter(Boolean) },
    });
    await audit(session!.user.id, "upload", "media", asset.id);
    return json(asset, 201);
  }
  await audit(session!.user.id, "upload", "file", fileUrl);
  return json({ fileUrl, mimeType: file.type, sizeBytes: file.size }, 201);
}

export async function GET() {
  const { error } = await requireRole("VIEWER");
  if (error) return error;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return json(rows);
}
