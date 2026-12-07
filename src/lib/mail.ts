import nodemailer from "nodemailer";
import type { EnquiryInput } from "@/lib/validation";
import { company } from "@/data/company";

function transporter() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendEnquiryNotification(data: EnquiryInput, id: string) {
  const t = transporter();
  if (!t) {
    console.warn("[mail] SMTP not configured – enquiry stored only:", id);
    return false;
  }
  const rows = [
    ["Name", data.name],
    ["Company", data.company || "-"],
    ["Email", data.email],
    ["Phone", data.phone || "-"],
    ["Service", data.service || "-"],
    ["Subject", data.subject],
  ]
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#64748b">${k}</td><td style="padding:6px 12px"><strong>${escape(v)}</strong></td></tr>`)
    .join("");

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;border:1px solid #e2e8f0">
    <div style="background:#1457A6;color:#fff;padding:16px 24px"><h2 style="margin:0;font-size:18px">New website enquiry</h2></div>
    <div style="padding:16px 24px">
      <table style="border-collapse:collapse;width:100%">${rows}</table>
      <h3 style="margin-top:20px;color:#10243A">Message</h3>
      <p style="white-space:pre-wrap;line-height:1.6">${escape(data.message)}</p>
      <p style="color:#94a3b8;font-size:12px;margin-top:24px">Reference: ${id} · Sent from ${company.website}</p>
    </div>
  </div>`;

  await t.sendMail({
    from: process.env.MAIL_FROM ?? `"${company.shortName} Website" <no-reply@alshurooqalzahi.com>`,
    to: process.env.MAIL_TO ?? company.email,
    replyTo: data.email,
    subject: `[Enquiry] ${data.subject} – ${data.name}`,
    html,
    text: `New enquiry from ${data.name} (${data.email})\n\n${data.message}`,
  });
  return true;
}
