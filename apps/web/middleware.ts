import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = ["/api/health", "/api/auth", "/login", "/register", "/"];

/**
 * Middleware for API routes and protected pages.
 * Better Auth handles authentication internally.
 */
export async function middleware(request: NextRequest) {
  // Allow public paths
  if (PUBLIC_PATHS.some((path) => request.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // For now, allow all requests - authentication is handled by Better Auth
  return NextResponse.next();
}

export const config = {
  matcher: ["/(dashboard/:path*)", "/api/:path*"],
};
