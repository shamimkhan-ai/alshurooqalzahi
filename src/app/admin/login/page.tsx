import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session?.user) redirect("/admin");
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-navy p-6">
      <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-card-hover">
        <div className="mb-6 text-center">
          <img src="/brand/logo.png" alt="Al Shurooq Al Zahi Contracting LLC SPC" className="mx-auto h-14 w-auto" />
          <h1 className="mt-4 font-display text-xl font-bold text-brand-navy">Administrator sign in</h1>
          <p className="mt-1 text-xs text-slate-500">Al Shurooq Al Zahi Contracting LLC SPC</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
