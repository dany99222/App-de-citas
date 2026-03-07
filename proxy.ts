import { NextRequest, NextResponse } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

export async function proxy(request: NextRequest) {
  console.log("🔒 proxy corriendo:", request.nextUrl.pathname)
  
  const session = getSessionCookie(request)
  console.log("sesión:", session)

  const isAuthRoute = request.nextUrl.pathname.startsWith("/login") ||
    request.nextUrl.pathname.startsWith("/register")

  if (!session && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL("/appointment", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}