import { prisma } from "@/lib/prisma";
import { crud } from "@/lib/admin-api";
import { bannerCreate, bannerUpdate } from "@/lib/admin-schemas";

export const runtime = "nodejs";
const api = crud({ entity: "banner", delegate: () => prisma.banner as never, createSchema: bannerCreate, updateSchema: bannerUpdate, orderBy: { order: "asc" } });
export const GET = api.collection.GET;
export const POST = api.collection.POST;
