import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Session cookie name
const SESSION_COOKIE_NAME = "fp-session"

// Proxy - check for session cookie
export function proxy(request: NextRequest) {
  // Check for session cookie
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)

  const pathname = request.nextUrl.pathname

  // Protect /member routes (except login, forgot-password, etc.)
  if (pathname.startsWith("/member")) {
    // Allow public member routes
    const publicMemberRoutes = [
      "/member/login",
      "/member/forgot-password",
      "/member/reset-password",
      "/member/reset-password-success",
      "/member/verify-email",
      "/member/verify-email-redeem",
    ]

    const isPublicRoute = publicMemberRoutes.some(
      (route) => pathname === route || pathname.startsWith(route + "/")
    )

    if (!isPublicRoute && !sessionCookie) {
      return NextResponse.redirect(new URL("/member/login", request.url))
    }
  }

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/member/login", request.url))
    }
    // Note: Role-based protection is handled in the admin layout
    // since we can't decode JWT in proxy
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/member/:path*", "/admin/:path*"],
}
