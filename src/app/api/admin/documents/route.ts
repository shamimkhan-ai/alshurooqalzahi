import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { documentCreate, documentUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "document", delegate: () => prisma.document as never, createSchema: documentCreate, updateSchema: documentUpdate, orderBy: { createdAt: "desc" } });
export const GET = api.collection.GET;
export const POST = api.collection.POST;
