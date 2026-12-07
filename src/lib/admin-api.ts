/**
 * Shared helpers for admin API routes: auth guard, JSON parsing, audit logging
 * and a generic CRUD factory for simple content models.
 */
import { NextResponse } from "next/server";
import type { ZodType, ZodTypeDef } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole, type Role } from "@/lib/auth";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

export async function parseBody<T>(req: Request, schema: ZodType<T, ZodTypeDef, unknown>): Promise<{ data: T; error: null } | { data: null; error: NextResponse }> {
  try {
    const raw = await req.json();
    const parsed = schema.safeParse(raw);
    if (!parsed.success) return { data: null, error: json({ error: "Validation failed", issues: parsed.error.flatten().fieldErrors }, 422) };
    return { data: parsed.data, error: null };
  } catch {
    return { data: null, error: json({ error: "Invalid JSON" }, 400) };
  }
}

export async function audit(userId: string | undefined, action: string, entity: string, entityId?: string, meta?: unknown) {
  try {
    await prisma.auditLog.create({ data: { userId, action, entity, entityId, meta: meta as object | undefined } });
  } catch (e) {
    console.warn("[audit] failed", (e as Error).message);
  }
}

type Delegate = {
  findMany: (args?: unknown) => Promise<unknown[]>;
  findUnique: (args: unknown) => Promise<unknown>;
  create: (args: unknown) => Promise<unknown>;
  update: (args: unknown) => Promise<unknown>;
  delete: (args: unknown) => Promise<unknown>;
};

/**
 * Builds list/create/get/update/delete handlers for a content model.
 * Usage in route.ts:  export const { GET, POST } = crud(...).collection
 *                     export const { GET, PATCH, DELETE } = crud(...).item
 */
export function crud<TCreate, TUpdate>(opts: {
  entity: string;
  delegate: () => Delegate;
  createSchema: ZodType<TCreate, ZodTypeDef, unknown>;
  updateSchema: ZodType<TUpdate, ZodTypeDef, unknown>;
  orderBy?: unknown;
  readRole?: Role;
  writeRole?: Role;
  deleteRole?: Role;
}) {
  const readRole = opts.readRole ?? "VIEWER";
  const writeRole = opts.writeRole ?? "EDITOR";
  const deleteRole = opts.deleteRole ?? "ADMIN";

  const collection = {
    async GET() {
      const { error } = await requireRole(readRole);
      if (error) return error;
      const rows = await opts.delegate().findMany({ orderBy: opts.orderBy ?? { createdAt: "desc" } });
      return json(rows);
    },
    async POST(req: Request) {
      const { session, error } = await requireRole(writeRole);
      if (error) return error;
      const parsed = await parseBody(req, opts.createSchema);
      if (parsed.error) return parsed.error;
      const row = (await opts.delegate().create({ data: parsed.data })) as { id: string };
      await audit(session!.user.id, "create", opts.entity, row.id);
      return json(row, 201);
    },
  };

  const item = {
    async GET(_req: Request, { params }: { params: { id: string } }) {
      const { error } = await requireRole(readRole);
      if (error) return error;
      const row = await opts.delegate().findUnique({ where: { id: params.id } });
      return row ? json(row) : json({ error: "Not found" }, 404);
    },
    async PATCH(req: Request, { params }: { params: { id: string } }) {
      const { session, error } = await requireRole(writeRole);
      if (error) return error;
      const parsed = await parseBody(req, opts.updateSchema);
      if (parsed.error) return parsed.error;
      const row = await opts.delegate().update({ where: { id: params.id }, data: parsed.data });
      await audit(session!.user.id, "update", opts.entity, params.id);
      return json(row);
    },
    async DELETE(_req: Request, { params }: { params: { id: string } }) {
      const { session, error } = await requireRole(deleteRole);
      if (error) return error;
      await opts.delegate().delete({ where: { id: params.id } });
      await audit(session!.user.id, "delete", opts.entity, params.id);
      return json({ ok: true });
    },
  };

  return { collection, item };
}
