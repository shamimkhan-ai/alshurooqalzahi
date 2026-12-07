import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { projectCreate, projectUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "project", delegate: () => prisma.project as never, createSchema: projectCreate, updateSchema: projectUpdate, orderBy: { order: "asc" } });
export const GET = api.collection.GET;
export const POST = api.collection.POST;
