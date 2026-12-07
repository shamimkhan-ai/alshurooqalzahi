import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { serviceCreate, serviceUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "service", delegate: () => prisma.service as never, createSchema: serviceCreate, updateSchema: serviceUpdate, orderBy: { order: "asc" } });
export const GET = api.collection.GET;
export const POST = api.collection.POST;
