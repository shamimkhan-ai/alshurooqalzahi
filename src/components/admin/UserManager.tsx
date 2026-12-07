"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Loader2, UserPlus } from "lucide-react";

type User = { id: string; email: string; name: string; role: "ADMIN" | "EDITOR" | "VIEWER"; active: boolean };
const ROLES = ["ADMIN", "EDITOR", "VIEWER"] as const;

export function UserManager() {
  const [users, setUsers] = useState<User[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/users", { cache: "no-store" });
    if (res.ok) setUsers(await res.json());
  }, []);
  useEffect(() => { load(); }, [load]);

  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const fd = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/admin/users", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(fd) });
    setBusy(false);
    if (!res.ok) return setErr("Could not create user (check email uniqueness and password length ≥ 10).");
    e.currentTarget.reset();
    load();
  }

  async function patch(id: string, data: Partial<User> & { password?: string }) {
    await fetch(`/api/admin/users?id=${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    load();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-brand-navy">Users & Roles</h1>
        <p className="text-sm text-slate-500">ADMIN: full access incl. settings and deletion · EDITOR: manage content and enquiries · VIEWER: read-only.</p>
      </div>
      <div className="overflow-x-auto rounded-lg bg-white shadow-card ring-1 ring-slate-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-grey text-xs uppercase tracking-wider text-slate-500">
            <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Active</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">
                  <select className="input !py-1.5" value={u.role} onChange={(e) => patch(u.id, { role: e.target.value as User["role"] })}>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3"><input type="checkbox" checked={u.active} onChange={(e) => patch(u.id, { active: e.target.checked })} className="h-4 w-4 accent-brand-blue" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={create} className="rounded-lg bg-white p-6 shadow-card ring-1 ring-slate-100">
        <h2 className="font-display font-semibold text-brand-navy">Add user</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-4">
          <input name="name" required placeholder="Full name" className="input" />
          <input name="email" type="email" required placeholder="Email" className="input" />
          <input name="password" type="password" required minLength={10} placeholder="Password (min 10)" className="input" />
          <select name="role" className="input" defaultValue="EDITOR">{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
        </div>
        {err && <p className="mt-3 text-sm text-red-700">{err}</p>}
        <button type="submit" disabled={busy} className="btn-primary mt-4 disabled:opacity-60">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />} Create user</button>
      </form>
    </div>
  );
}
