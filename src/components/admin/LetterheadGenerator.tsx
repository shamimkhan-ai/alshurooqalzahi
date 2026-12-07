"use client";

import { useState, type FormEvent } from "react";
import { FileDown, Loader2, Plus, Trash2 } from "lucide-react";

type Template = "letter" | "quotation" | "proposal" | "purchase-order" | "correspondence";
type Item = { description: string; qty: number; unit: string; rate: number };

const templates: { id: Template; label: string; hint: string; items: boolean }[] = [
  { id: "letter", label: "Official business letter", hint: "Formal letters to clients, consultants and authorities.", items: false },
  { id: "quotation", label: "Quotation", hint: "Priced offer with line items, VAT and terms.", items: true },
  { id: "proposal", label: "Commercial proposal", hint: "Scope narrative with optional pricing schedule.", items: true },
  { id: "purchase-order", label: "Purchase order", hint: "Orders to suppliers and subcontractors.", items: true },
  { id: "correspondence", label: "Business correspondence", hint: "General memos, confirmations and notices.", items: false },
];

const refPrefix: Record<Template, string> = { letter: "ASZ/LTR", quotation: "ASZ/QTN", proposal: "ASZ/PRP", "purchase-order": "ASZ/PO", correspondence: "ASZ/COR" };

export function LetterheadGenerator() {
  const [template, setTemplate] = useState<Template>("letter");
  const [items, setItems] = useState<Item[]>([{ description: "", qty: 1, unit: "Nos", rate: 0 }]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const tpl = templates.find((t) => t.id === template)!;

  async function generate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const payload = {
      template,
      reference: fd.reference,
      date: fd.date || undefined,
      recipientName: fd.recipientName,
      recipientCompany: fd.recipientCompany,
      recipientAddress: fd.recipientAddress,
      subject: fd.subject,
      body: fd.body,
      signatoryName: fd.signatoryName,
      signatoryTitle: fd.signatoryTitle,
      currency: fd.currency || "AED",
      vatPercent: Number(fd.vatPercent || 5),
      terms: fd.terms,
      lineItems: tpl.items ? items.filter((i) => i.description.trim()) : undefined,
    };
    const res = await fetch("/api/admin/generate-document", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    setBusy(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      return setErr(j.error ?? "Generation failed");
    }
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = res.headers.get("content-disposition")?.match(/filename="(.+)"/)?.[1] ?? "document.docx";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const today = new Date().toISOString().slice(0, 10);
  const autoRef = `${refPrefix[template]}/${new Date().getFullYear()}/${String(Date.now()).slice(-4)}`;

  return (
    <form onSubmit={generate} className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-navy">Letterhead Document Generator</h1>
        <p className="text-sm text-slate-500">Generates A4 Word documents on the official company letterhead – original logo, blue branding, header/footer and contact strip preserved.</p>
      </div>

      <section className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
        <h2 className="font-display font-semibold text-brand-navy">1. Template</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {templates.map((t) => (
            <label key={t.id} className={`cursor-pointer rounded-md border p-4 text-sm ${template === t.id ? "border-brand-blue bg-brand-blue-light" : "border-slate-200 hover:border-brand-blue/50"}`}>
              <input type="radio" name="template" value={t.id} checked={template === t.id} onChange={() => setTemplate(t.id)} className="sr-only" />
              <p className="font-semibold text-brand-navy">{t.label}</p>
              <p className="mt-1 text-xs text-slate-500">{t.hint}</p>
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
        <h2 className="font-display font-semibold text-brand-navy">2. Details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="reference">Reference *</label><input id="reference" name="reference" required className="input" defaultValue={autoRef} key={template} /></div>
          <div><label className="label" htmlFor="date">Date</label><input id="date" name="date" type="date" className="input" defaultValue={today} /></div>
          <div><label className="label" htmlFor="recipientName">Recipient name</label><input id="recipientName" name="recipientName" className="input" /></div>
          <div><label className="label" htmlFor="recipientCompany">Recipient company</label><input id="recipientCompany" name="recipientCompany" className="input" /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="recipientAddress">Recipient address</label><textarea id="recipientAddress" name="recipientAddress" rows={2} className="input" /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="subject">Subject</label><input id="subject" name="subject" className="input" /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="body">Body text</label><textarea id="body" name="body" rows={8} className="input" placeholder="Dear Sir/Madam, …" /></div>
          <div><label className="label" htmlFor="signatoryName">Signatory name</label><input id="signatoryName" name="signatoryName" className="input" /></div>
          <div><label className="label" htmlFor="signatoryTitle">Signatory title</label><input id="signatoryTitle" name="signatoryTitle" className="input" placeholder="General Manager" /></div>
        </div>
      </section>

      {tpl.items && (
        <section className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-brand-navy">3. Line items</h2>
            <div className="flex items-center gap-3 text-sm">
              <label>Currency <input name="currency" defaultValue="AED" className="input !w-20 !py-1.5" /></label>
              <label>VAT % <input name="vatPercent" type="number" defaultValue={5} min={0} max={100} className="input !w-20 !py-1.5" /></label>
            </div>
          </div>
          <table className="mt-4 w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wider text-slate-500"><tr><th className="pb-2">Description</th><th className="pb-2 w-20">Qty</th><th className="pb-2 w-24">Unit</th><th className="pb-2 w-32">Rate</th><th className="w-10" /></tr></thead>
            <tbody>
              {items.map((it, i) => (
                <tr key={i}>
                  <td className="pr-2 pb-2"><input className="input !py-2" value={it.description} onChange={(e) => setItems((a) => a.map((x, j) => (j === i ? { ...x, description: e.target.value } : x)))} /></td>
                  <td className="pr-2 pb-2"><input type="number" min={0} step="any" className="input !py-2" value={it.qty} onChange={(e) => setItems((a) => a.map((x, j) => (j === i ? { ...x, qty: Number(e.target.value) } : x)))} /></td>
                  <td className="pr-2 pb-2"><input className="input !py-2" value={it.unit} onChange={(e) => setItems((a) => a.map((x, j) => (j === i ? { ...x, unit: e.target.value } : x)))} /></td>
                  <td className="pr-2 pb-2"><input type="number" min={0} step="any" className="input !py-2" value={it.rate} onChange={(e) => setItems((a) => a.map((x, j) => (j === i ? { ...x, rate: Number(e.target.value) } : x)))} /></td>
                  <td className="pb-2"><button type="button" aria-label="Remove" onClick={() => setItems((a) => a.filter((_, j) => j !== i))} className="rounded p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" onClick={() => setItems((a) => [...a, { description: "", qty: 1, unit: "Nos", rate: 0 }])} className="btn-secondary !py-2"><Plus className="h-4 w-4" /> Add line</button>
          <div className="mt-4"><label className="label" htmlFor="terms">Terms & conditions</label><textarea id="terms" name="terms" rows={4} className="input" placeholder="Validity, payment terms, delivery, exclusions…" /></div>
        </section>
      )}

      {err && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileDown className="h-4 w-4" />} Generate .docx on letterhead</button>
      <p className="text-xs text-slate-500">To issue as PDF, open the generated file in Word and “Save as PDF”. The letterhead layout is configured in <code>src/lib/letterhead.ts</code> and the original logo in <code>public/brand/logo.png</code>.</p>
    </form>
  );
}
