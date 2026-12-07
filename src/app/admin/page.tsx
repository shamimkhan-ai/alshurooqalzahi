import Link from "next/link";
import { Inbox, Wrench, FolderKanban, FileText, Images, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboard() {
  const [newEnquiries, enquiries, services, projects, documents, media, recent, logs] = await Promise.all([
    prisma.enquiry.count({ where: { status: "NEW" } }),
    prisma.enquiry.count(),
    prisma.service.count(),
    prisma.project.count(),
    prisma.document.count(),
    prisma.mediaAsset.count(),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { user: { select: { name: true } } } }),
  ]);

  const stats = [
    { label: "New enquiries", value: newEnquiries, sub: `${enquiries} total`, icon: Inbox, href: "/admin/enquiries" },
    { label: "Services", value: services, icon: Wrench, href: "/admin/services" },
    { label: "Projects", value: projects, icon: FolderKanban, href: "/admin/projects" },
    { label: "Documents", value: documents, icon: FileText, href: "/admin/documents" },
    { label: "Media assets", value: media, icon: Images, href: "/admin/media" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-navy">Dashboard</h1>
        <p className="text-sm text-slate-500">Overview of website content and incoming enquiries.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-lg bg-white p-5 shadow-card ring-1 ring-slate-100 hover:ring-brand-blue">
            <s.icon className="h-5 w-5 text-brand-blue" />
            <p className="mt-3 font-display text-3xl font-bold text-brand-navy">{s.value}</p>
            <p className="text-sm text-slate-600">{s.label}</p>
            {s.sub && <p className="text-xs text-slate-400">{s.sub}</p>}
          </Link>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
          <h2 className="font-display font-semibold text-brand-navy">Recent enquiries</h2>
          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            {recent.length === 0 && <li className="py-3 text-slate-400">No enquiries yet.</li>}
            {recent.map((e) => (
              <li key={e.id} className="flex items-center justify-between py-3">
                <div>
                  <Link href={`/admin/enquiries?id=${e.id}`} className="font-medium text-brand-navy hover:text-brand-blue">{e.subject}</Link>
                  <p className="text-xs text-slate-500">{e.name} · {e.email}</p>
                </div>
                <span className="rounded bg-brand-blue-light px-2 py-0.5 text-[10px] font-semibold uppercase text-brand-blue">{e.status}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
          <h2 className="font-display font-semibold text-brand-navy">Activity log</h2>
          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            {logs.length === 0 && <li className="py-3 text-slate-400">No activity recorded.</li>}
            {logs.map((l) => (
              <li key={l.id} className="flex items-center gap-3 py-3">
                <Clock className="h-4 w-4 text-slate-400" />
                <p className="flex-1"><span className="font-medium">{l.user?.name ?? "System"}</span> {l.action} {l.entity}</p>
                <span className="text-xs text-slate-400">{formatDate(l.createdAt)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
