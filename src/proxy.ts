import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js 16 Proxy (`src/proxy.ts`, superseding `middleware.ts`).
 * Scoped strictly to private/admin/dynamic segments so public storefront routes
 * stay 100% static/cached with zero per-request proxy overhead.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  // Prevent search engines and shared CDN caches from indexing/caching private user/admin shells
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "private, no-store, max-age=0");

  // Forward pathname hint if needed by server diagnostics
  response.headers.set("X-AdiSwad-Route", request.nextUrl.pathname);

  return response;
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/account",
    "/account/:path*",
    "/checkout",
    "/checkout/:path*",
  ],
};
