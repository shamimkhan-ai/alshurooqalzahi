import { withAuth } from "next-auth/middleware";

/** Protects the admin dashboard and admin API routes. */
export default withAuth({
  pages: { signIn: "/admin/login" },
  callbacks: {
    authorized: ({ token, req }) => {
      const path = req.nextUrl.pathname;
      if (path.startsWith("/admin/login")) return true;
      return Boolean(token);
    },
  },
});

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
