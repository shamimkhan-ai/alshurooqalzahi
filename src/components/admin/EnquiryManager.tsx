"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, Mail, Phone } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

type Enquiry = { id: string; name: string; company?: string | null; email: string; phone?: string | null; subject: string; service?: string | null; message: string; status: string; notes?: string | null; createdAt: string };
const STATUSES = ["NEW", "IN_PROGRESS", "CLOSED", "SPAM"];

export function EnquiryManager() {
  const params = useSearchParams();
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [status, setStatus] = useState<string>("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Enquiry | null>(null);
  const [notes, setNotes] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const q = new URLSearchParams({ page: String(page), ...(status ? { status } : {}) });
    const res = await fetch(`/api/admin/enquiries?${q}`, { cache: "no-store" });
    const j = await res.json();
    setRows(j.rows ?? []);
    setPages(j.pages ?? 1);
    setLoading(false);
  }, [page, status]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const id = params.get("id");
    if (id) fetch(`/api/admin/enquiries/${id}`).then((r) => r.ok && r.json()).then((e) => e && open(e));
  }, [params]);

  function open(e: Enquiry) {
    setActive(e);
    setNotes(e.notes ?? "");
  }

  async function update(id: string, data: { status?: string; notes?: string }) {
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    if (res.ok) {
      const row = await res.json();
      setActive(row);
      load();
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-navy">Enquiries</h1>
        <p className="text-sm text-slate-500">Incoming enquiries from the website contact forms.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {["", ...STATUSES].map((s) => (
          <button key={s} onClick={() => { setStatus(s); setPage(1); }} className={cn("rounded-full px-4 py-1.5 text-xs font-semibold", status === s ? "bg-brand-blue text-white" : "bg-white text-brand-navy ring-1 ring-slate-200")}>{s || "ALL"}</button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="overflow-x-auto rounded-lg bg-white shadow-card ring-1 ring-slate-100 lg:col-span-3">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-grey text-xs uppercase tracking-wider text-slate-500">
              <tr><th className="px-4 py-3">Date</th><th className="px-4 py-3">From</th><th className="px-4 py-3">Subject</th><th className="px-4 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && <tr><td colSpan={4} className="px-4 py-8 text-center"><Loader2 className="mx-auto h-5 w-5 animate-spin text-slate-400" /></td></tr>}
              {!loading && rows.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">No enquiries.</td></tr>}
              {rows.map((e) => (
                <tr key={e.id} onClick={() => open(e)} className={cn("cursor-pointer hover:bg-brand-grey/60", active?.id === e.id && "bg-brand-blue-light")}>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">{formatDate(e.createdAt)}</td>
                  <td className="px-4 py-3"><p className="font-medium text-brand-navy">{e.name}</p><p className="text-xs text-slate-500">{e.company}</p></td>
                  <td className="max-w-[16rem] truncate px-4 py-3">{e.subject}</td>
                  <td className="px-4 py-3"><span className="rounded bg-brand-grey px-2 py-0.5 text-[10px] font-semibold uppercase">{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {pages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs">
              <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="btn-secondary !py-1.5 disabled:opacity-40">Previous</button>
              <span>Page {page} of {pages}</span>
              <button disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="btn-secondary !py-1.5 disabled:opacity-40">Next</button>
            </div>
          )}
        </div>
        <div className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100 lg:col-span-2">
          {!active ? (
            <p className="text-sm text-slate-400">Select an enquiry to view details.</p>
          ) : (
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">{formatDate(active.createdAt)} · {active.service || "General"}</p>
                <h2 className="font-display text-lg font-semibold text-brand-navy">{active.subject}</h2>
                <p className="font-medium">{active.name}{active.company ? ` · ${active.company}` : ""}</p>
                <div className="mt-1 flex flex-wrap gap-3 text-xs">
                  <a href={`mailto:${active.email}`} className="inline-flex items-center gap-1 text-brand-blue"><Mail className="h-3 w-3" /> {active.email}</a>
                  {active.phone && <a href={`tel:${active.phone}`} className="inline-flex items-center gap-1 text-brand-blue"><Phone className="h-3 w-3" /> {active.phone}</a>}
                </div>
              </div>
              <p className="whitespace-pre-wrap rounded bg-brand-grey p-4 leading-relaxed">{active.message}</p>
              <div>
                <label className="label">Status</label>
                <select className="input" value={active.status} onChange={(e) => update(active.id, { status: e.target.value })}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Internal notes</label>
                <textarea className="input" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
                <button onClick={() => update(active.id, { notes })} className="btn-primary mt-2 !py-2">Save notes</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
