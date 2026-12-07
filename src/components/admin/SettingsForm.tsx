"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, Save } from "lucide-react";

const groups: { title: string; fields: { key: string; label: string; help?: string; textarea?: boolean }[] }[] = [
  {
    title: "Company information",
    fields: [
      { key: "companyName", label: "Company name" },
      { key: "intro", label: "Company introduction (homepage & about)", textarea: true },
    ],
  },
  {
    title: "Contact details",
    fields: [
      { key: "address", label: "Address" },
      { key: "poBox", label: "P.O. Box" },
      { key: "phone", label: "Telephone", help: "Leave blank until verified – blank fields are hidden on the website." },
      { key: "mobile", label: "Mobile" },
      { key: "whatsapp", label: "WhatsApp number", help: "International format, digits only (e.g. 9715XXXXXXXX). Enables the WhatsApp button." },
      { key: "email", label: "Email" },
      { key: "website", label: "Website" },
    ],
  },
  {
    title: "Registration (shown in footer, contact page and letterhead)",
    fields: [
      { key: "crNumber", label: "CR Number" },
      { key: "vatNumber", label: "VAT / TRN Number" },
    ],
  },
  {
    title: "Google Maps",
    fields: [
      { key: "mapEmbedUrl", label: "Embed URL", help: "Google Maps → Share → Embed a map → copy the src URL. Overrides lat/lng." },
      { key: "mapLat", label: "Latitude" },
      { key: "mapLng", label: "Longitude" },
    ],
  },
];

export function SettingsForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [state, setState] = useState<"loading" | "idle" | "saving" | "saved" | "error">("loading");

  useEffect(() => {
    fetch("/api/admin/settings", { cache: "no-store" }).then((r) => r.json()).then((j) => { setValues(j); setState("idle"); });
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    setState("saving");
    const res = await fetch("/api/admin/settings", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(values) });
    setState(res.ok ? "saved" : "error");
  }

  if (state === "loading") return <Loader2 className="h-6 w-6 animate-spin text-slate-400" />;

  return (
    <form onSubmit={save} className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-navy">Company Settings</h1>
        <p className="text-sm text-slate-500">Contact details, registration numbers and map location used across the website and generated documents.</p>
      </div>
      {groups.map((g) => (
        <section key={g.title} className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
          <h2 className="font-display font-semibold text-brand-navy">{g.title}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {g.fields.map((f) => (
              <div key={f.key} className={f.textarea ? "sm:col-span-2" : ""}>
                <label htmlFor={f.key} className="label">{f.label}</label>
                {f.textarea ? (
                  <textarea id={f.key} rows={4} className="input" value={values[f.key] ?? ""} onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))} />
                ) : (
                  <input id={f.key} className="input" value={values[f.key] ?? ""} onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))} />
                )}
                {f.help && <p className="mt-1 text-xs text-slate-500">{f.help}</p>}
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="flex items-center gap-4">
        <button type="submit" disabled={state === "saving"} className="btn-primary disabled:opacity-60">
          {state === "saving" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save settings
        </button>
        {state === "saved" && <p className="text-sm text-green-700">Saved. Changes appear on the next page load.</p>}
        {state === "error" && <p className="text-sm text-red-700">Save failed – administrator role required.</p>}
      </div>
    </form>
  );
}
