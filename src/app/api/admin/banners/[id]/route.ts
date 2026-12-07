import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { bannerCreate, bannerUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "banner", delegate: () => prisma.banner as never, createSchema: bannerCreate, updateSchema: bannerUpdate });
export const GET = api.item.GET;
export const PATCH = api.item.PATCH;
export const DELETE = api.item.DELETE;
