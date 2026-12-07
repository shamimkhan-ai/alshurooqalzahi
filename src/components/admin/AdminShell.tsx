"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { FileText, FolderKanban, Images, Inbox, LayoutDashboard, LogOut, Menu, Settings, Shield, Users, Wrench, X, FileSignature, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/auth";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, min: "VIEWER" },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, min: "VIEWER" },
  { href: "/admin/services", label: "Services", icon: Wrench, min: "EDITOR" },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban, min: "EDITOR" },
  { href: "/admin/banners", label: "Homepage Banners", icon: Images, min: "EDITOR" },
  { href: "/admin/media", label: "Media Library", icon: Images, min: "EDITOR" },
  { href: "/admin/documents", label: "Documents", icon: FileText, min: "EDITOR" },
  { href: "/admin/letterhead", label: "Letterhead Generator", icon: FileSignature, min: "EDITOR" },
  { href: "/admin/settings", label: "Company Settings", icon: Settings, min: "ADMIN" },
  { href: "/admin/users", label: "Users & Roles", icon: Users, min: "ADMIN" },
] as const;

const rank: Record<Role, number> = { VIEWER: 1, EDITOR: 2, ADMIN: 3 };

export function AdminShell({ children, user }: { children: React.ReactNode; user: { name: string; email: string; role: Role } }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = nav.filter((n) => rank[user.role] >= rank[n.min as Role]);

  const sidebar = (
    <nav className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-5">
        <img src="/brand/logo-mark.png" alt="" className="h-10 w-10 rounded bg-white p-0.5" />
        <div className="leading-tight">
          <p className="font-display text-sm font-bold text-white">Al Shurooq Al Zahi</p>
          <p className="text-[10px] uppercase tracking-widest text-white/50">Administration</p>
        </div>
      </div>
      <ul className="flex-1 space-y-0.5 px-3">
        {items.map((n) => {
          const active = n.href === "/admin" ? pathname === "/admin" : pathname.startsWith(n.href);
          return (
            <li key={n.href}>
              <Link href={n.href} onClick={() => setOpen(false)} className={cn("flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-white/70 hover:bg-white/10 hover:text-white", active && "bg-brand-blue text-white")}>
                <n.icon className="h-4 w-4" /> {n.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-white/10 p-4 text-xs text-white/60">
        <p className="font-medium text-white">{user.name}</p>
        <p className="truncate">{user.email}</p>
        <p className="mt-1 inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider"><Shield className="h-3 w-3" /> {user.role}</p>
        <div className="mt-3 flex gap-2">
          <Link href="/" target="_blank" className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1.5 hover:bg-white/20"><ExternalLink className="h-3 w-3" /> View site</Link>
          <button onClick={() => signOut({ callbackUrl: "/admin/login" })} className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1.5 hover:bg-white/20"><LogOut className="h-3 w-3" /> Sign out</button>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-brand-grey">
      <aside className="hidden w-64 shrink-0 bg-brand-navy lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <aside className="w-72 bg-brand-navy">{sidebar}</aside>
          <button aria-label="Close menu" className="flex-1 bg-black/50" onClick={() => setOpen(false)} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-8">
          <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          <p className="text-sm text-slate-500">Secure administration dashboard</p>
          <span className="text-xs text-slate-400">{new Date().toLocaleDateString("en-GB")}</span>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
