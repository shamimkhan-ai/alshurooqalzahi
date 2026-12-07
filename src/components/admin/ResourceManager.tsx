"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "checkbox" | "select" | "list" | "image" | "file";
  options?: string[];
  required?: boolean;
  help?: string;
  /** for type "file": accepted upload kind */
  uploadKind?: "image" | "document";
};

type Row = Record<string, unknown> & { id: string };

export function ResourceManager({
  title,
  description,
  endpoint,
  fields,
  columns,
  canDelete = true,
}: {
  title: string;
  description?: string;
  endpoint: string; // e.g. /api/admin/services
  fields: FieldDef[];
  columns: { key: string; label: string; render?: (row: Row) => React.ReactNode }[];
  canDelete?: boolean;
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(endpoint, { cache: "no-store" });
    setRows(res.ok ? await res.json() : []);
    setLoading(false);
  }, [endpoint]);

  useEffect(() => { load(); }, [load]);

  async function remove(id: string) {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    const res = await fetch(`${endpoint}/${id}`, { method: "DELETE" });
    if (!res.ok) return setError("Delete failed – you may not have permission.");
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-navy">{title}</h1>
          {description && <p className="text-sm text-slate-500">{description}</p>}
        </div>
        <button onClick={() => setEditing("new")} className="btn-primary !py-2.5"><Plus className="h-4 w-4" /> Add new</button>
      </div>
      {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="overflow-x-auto rounded-lg bg-white shadow-card ring-1 ring-slate-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-grey text-xs uppercase tracking-wider text-slate-500">
            <tr>
              {columns.map((c) => <th key={c.key} className="px-4 py-3">{c.label}</th>)}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-slate-400"><Loader2 className="mx-auto h-5 w-5 animate-spin" /></td></tr>}
            {!loading && rows.length === 0 && <tr><td colSpan={columns.length + 1} className="px-4 py-8 text-center text-slate-400">No records yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-brand-grey/60">
                {columns.map((c) => <td key={c.key} className="max-w-xs truncate px-4 py-3 align-middle">{c.render ? c.render(r) : String(r[c.key] ?? "")}</td>)}
                <td className="px-4 py-3 text-right">
                  <button onClick={() => setEditing(r)} aria-label="Edit" className="rounded p-1.5 text-brand-blue hover:bg-brand-blue-light"><Pencil className="h-4 w-4" /></button>
                  {canDelete && <button onClick={() => remove(r.id)} aria-label="Delete" className="rounded p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <ResourceForm
          fields={fields}
          initial={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSubmit={async (data) => {
            const isNew = editing === "new";
            const res = await fetch(isNew ? endpoint : `${endpoint}/${(editing as Row).id}`, {
              method: isNew ? "POST" : "PATCH",
              headers: { "content-type": "application/json" },
              body: JSON.stringify(data),
            });
            if (!res.ok) {
              const j = await res.json().catch(() => ({}));
              throw new Error(j.error ? `${j.error}${j.issues ? ": " + Object.keys(j.issues).join(", ") : ""}` : "Save failed");
            }
            setEditing(null);
            load();
          }}
        />
      )}
    </div>
  );
}

function ResourceForm({ fields, initial, onClose, onSubmit }: { fields: FieldDef[]; initial: Row | null; onClose: () => void; onSubmit: (data: Record<string, unknown>) => Promise<void> }) {
  const [values, setValues] = useState<Record<string, unknown>>(() => {
    const v: Record<string, unknown> = {};
    for (const f of fields) {
      const cur = initial?.[f.name];
      v[f.name] = cur ?? (f.type === "checkbox" ? true : f.type === "number" ? 0 : f.type === "list" ? [] : "");
    }
    return v;
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [uploading, setUploading] = useState<string | null>(null);

  const set = (name: string, val: unknown) => setValues((v) => ({ ...v, [name]: val }));

  async function upload(field: FieldDef, file: File) {
    setUploading(field.name);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("kind", field.uploadKind ?? "image");
    fd.append("alt", String(values.title ?? values.heading ?? file.name));
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setUploading(null);
    if (!res.ok) return setErr("Upload failed");
    const j = await res.json();
    set(field.name, j.fileUrl);
    if (field.uploadKind === "document") {
      set("mimeType", j.mimeType);
      set("sizeBytes", j.sizeBytes);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const payload: Record<string, unknown> = {};
      for (const f of fields) {
        let v = values[f.name];
        if (f.type === "number") v = Number(v);
        if (f.type === "list" && typeof v === "string") v = v.split("\n").map((s) => s.trim()).filter(Boolean);
        if (v === "" && !f.required) v = null;
        payload[f.name] = v;
      }
      // carry hidden upload metadata
      if (values.mimeType) payload.mimeType = values.mimeType;
      if (values.sizeBytes) payload.sizeBytes = values.sizeBytes;
      await onSubmit(payload);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-brand-navy/70 p-4 pt-10" role="dialog" aria-modal="true">
      <form onSubmit={submit} className="w-full max-w-2xl rounded-lg bg-white shadow-card-hover">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-brand-navy">{initial ? "Edit item" : "Add item"}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded p-1 hover:bg-brand-grey"><X className="h-5 w-5" /></button>
        </div>
        <div className="grid gap-4 p-6 sm:grid-cols-2">
          {fields.map((f) => {
            const wide = f.type === "textarea" || f.type === "list" || f.type === "image" || f.type === "file";
            const id = `f-${f.name}`;
            return (
              <div key={f.name} className={cn(wide && "sm:col-span-2")}>
                {f.type !== "checkbox" && <label htmlFor={id} className="label">{f.label}{f.required && " *"}</label>}
                {f.type === "text" && <input id={id} className="input" required={f.required} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} />}
                {f.type === "number" && <input id={id} type="number" className="input" value={Number(values[f.name] ?? 0)} onChange={(e) => set(f.name, e.target.value)} />}
                {f.type === "textarea" && <textarea id={id} rows={4} className="input" required={f.required} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} />}
                {f.type === "list" && (
                  <textarea id={id} rows={5} className="input font-mono text-xs" placeholder="One item per line" value={Array.isArray(values[f.name]) ? (values[f.name] as string[]).join("\n") : String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} />
                )}
                {f.type === "select" && (
                  <select id={id} className="input" value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)}>
                    {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                )}
                {f.type === "checkbox" && (
                  <label className="mt-7 inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(values[f.name])} onChange={(e) => set(f.name, e.target.checked)} className="h-4 w-4 accent-brand-blue" /> {f.label}</label>
                )}
                {(f.type === "image" || f.type === "file") && (
                  <div className="flex flex-wrap items-center gap-3">
                    <input id={id} className="input flex-1" placeholder="/images/… or /uploads/…" required={f.required} value={String(values[f.name] ?? "")} onChange={(e) => set(f.name, e.target.value)} />
                    <label className="btn-secondary cursor-pointer !py-2.5">
                      {uploading === f.name ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Upload
                      <input type="file" className="sr-only" accept={f.uploadKind === "document" ? ".pdf,.docx" : "image/*"} onChange={(e) => e.target.files?.[0] && upload(f, e.target.files[0])} />
                    </label>
                    {f.type === "image" && values[f.name] ? <img src={String(values[f.name])} alt="" className="h-14 w-20 rounded object-cover ring-1 ring-slate-200" /> : null}
                  </div>
                )}
                {f.help && <p className="mt-1 text-xs text-slate-500">{f.help}</p>}
              </div>
            );
          })}
        </div>
        {err && <p className="mx-6 rounded bg-red-50 p-3 text-sm text-red-700">{err}</p>}
        <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">{busy && <Loader2 className="h-4 w-4 animate-spin" />} Save</button>
        </div>
      </form>
    </div>
  );
}
