"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { enquirySchema } from "@/lib/validation";

type FieldErrors = Partial<Record<string, string>>;

export function ContactForm({ services, defaultService }: { services: { slug: string; title: string }[]; defaultService?: string }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      const fe: FieldErrors = {};
      for (const issue of parsed.error.issues) fe[String(issue.path[0])] = issue.message;
      setErrors(fe);
      return;
    }
    setErrors({});
    setState("submitting");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      setState("success");
      form.reset();
    } catch (err) {
      setServerMsg((err as Error).message);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div role="status" className="rounded-lg bg-brand-blue-light p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-blue" />
        <h3 className="h3 mt-4">Thank you – your enquiry has been received.</h3>
        <p className="mt-2 text-sm text-slate-600">Our team will review your requirements and respond shortly.</p>
        <button onClick={() => setState("idle")} className="btn-secondary mt-6">Send another enquiry</button>
      </div>
    );
  }

  const field = (name: string) => (errors[name] ? <p id={`${name}-error`} className="mt-1 text-xs text-red-600">{errors[name]}</p> : null);
  const aria = (name: string) => ({ "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="name" className="label">Full name *</label>
        <input id="name" name="name" required className="input" autoComplete="name" {...aria("name")} />
        {field("name")}
      </div>
      <div>
        <label htmlFor="company" className="label">Company</label>
        <input id="company" name="company" className="input" autoComplete="organization" />
      </div>
      <div>
        <label htmlFor="email" className="label">Email address *</label>
        <input id="email" name="email" type="email" required className="input" autoComplete="email" {...aria("email")} />
        {field("email")}
      </div>
      <div>
        <label htmlFor="phone" className="label">Phone</label>
        <input id="phone" name="phone" type="tel" className="input" autoComplete="tel" placeholder="+971 …" {...aria("phone")} />
        {field("phone")}
      </div>
      <div>
        <label htmlFor="service" className="label">Service of interest</label>
        <select id="service" name="service" className="input" defaultValue={defaultService ?? ""}>
          <option value="">Select a service</option>
          {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
          <option value="General enquiry">General enquiry</option>
        </select>
      </div>
      <div>
        <label htmlFor="subject" className="label">Subject *</label>
        <input id="subject" name="subject" required className="input" {...aria("subject")} />
        {field("subject")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="label">Project details *</label>
        <textarea id="message" name="message" required rows={6} className="input" placeholder="Scope, location, timeline and any technical requirements." {...aria("message")} />
        {field("message")}
      </div>
      <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-500">By submitting this form you agree to be contacted regarding your enquiry.</p>
        <button type="submit" disabled={state === "submitting"} className="btn-primary disabled:opacity-60">
          {state === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send Enquiry
        </button>
      </div>
      {state === "error" && <p role="alert" className="sm:col-span-2 rounded-md bg-red-50 p-3 text-sm text-red-700">{serverMsg || "We could not send your enquiry. Please try again or email us directly."}</p>}
    </form>
  );
}
