import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { serviceCreate, serviceUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "service", delegate: () => prisma.service as never, createSchema: serviceCreate, updateSchema: serviceUpdate });
export const GET = api.item.GET;
export const PATCH = api.item.PATCH;
export const DELETE = api.item.DELETE;
