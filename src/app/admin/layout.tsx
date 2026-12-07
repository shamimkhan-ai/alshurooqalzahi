import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Providers } from "@/components/admin/Providers";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata = { title: "Administration", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  // Without a session only /admin/login is reachable (enforced by middleware), so render it bare.
  if (!session?.user) return <Providers>{children}</Providers>;
  return (
    <Providers>
      <AdminShell user={session.user}>{children}</AdminShell>
    </Providers>
  );
}
