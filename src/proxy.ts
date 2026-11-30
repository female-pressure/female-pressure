import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { SESSION_COOKIE_NAME } from "@/lib/auth-plugin"
import { PATHNAME_HEADER } from "@/lib/returnPath"

// remembers the page asked for, so the login form can return there
function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL("/member/login", request.url)
  loginUrl.searchParams.set(
    "next",
    request.nextUrl.pathname + request.nextUrl.search
  )
  return NextResponse.redirect(loginUrl)
}

export function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)

  const pathname = request.nextUrl.pathname
  // a server action checks the session itself; a redirect would break it
  const isServerAction = request.headers.has("next-action")

  if (pathname.startsWith("/member")) {
    const publicMemberRoutes = [
      "/member/login",
      "/member/forgot-password",
      "/member/legacy-reset",
      "/member/reset-password",
      "/member/reset-password-success",
      "/member/verify-email",
      "/member/verify-email-redeem",
    ]

    const isPublicRoute = publicMemberRoutes.some(
      (route) => pathname === route || pathname.startsWith(route + "/")
    )

    if (!isPublicRoute && !isServerAction && !sessionCookie) {
      return redirectToLogin(request)
    }
  }

  if (pathname.startsWith("/admin")) {
    if (!isServerAction && !sessionCookie) {
      return redirectToLogin(request)
    }
  }

  // the requested path, for the guards inside the app: a layout cannot read the
  // url, and the admin guards need it to build ?next=. set only on the matched
  // routes, which is where those guards are
  const headers = new Headers(request.headers)
  headers.set(
    PATHNAME_HEADER,
    request.nextUrl.pathname + request.nextUrl.search
  )
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ["/member/:path*", "/admin/:path*"],
}
