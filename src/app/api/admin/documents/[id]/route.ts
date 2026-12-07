import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { documentCreate, documentUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "document", delegate: () => prisma.document as never, createSchema: documentCreate, updateSchema: documentUpdate });
export const GET = api.item.GET;
export const PATCH = api.item.PATCH;
export const DELETE = api.item.DELETE;
