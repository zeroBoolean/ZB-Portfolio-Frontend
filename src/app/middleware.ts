import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

/**
 * Next.js middleware for route protection
 * This runs on every request before the page is rendered
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if accessing admin routes
  if (pathname.startsWith("/admin")) {
    // Skip middleware for login page
    if (pathname === "/admin/login") {
      return NextResponse.next();
    }

    // Check for authentication token
    const token = request.cookies.get("token")?.value;

    // Redirect to login if no token
    if (!token) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

// Configure which routes use this middleware
export const config = {
  matcher: ["/admin/:path*"],
};
