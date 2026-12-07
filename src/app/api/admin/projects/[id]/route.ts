import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { projectCreate, projectUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "project", delegate: () => prisma.project as never, createSchema: projectCreate, updateSchema: projectUpdate });
export const GET = api.item.GET;
export const PATCH = api.item.PATCH;
export const DELETE = api.item.DELETE;
