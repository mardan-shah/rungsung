import { NextResponse, type NextRequest } from "next/server";
import {
  createRefreshedSessionToken,
  decodeSession,
  getAdminSessionCookieName,
  getAdminSessionCookieOptions,
} from "@/lib/auth/token";

const adminCookieName = getAdminSessionCookieName();

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginRoute = pathname === "/admin/login";

  if (!isAdminRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(adminCookieName)?.value;
  const session = decodeSession(token);

  if (!session && !isLoginRoute) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (session && isLoginRoute) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if (!session) {
    return NextResponse.next();
  }

  const refreshed = createRefreshedSessionToken(session);
  const response = NextResponse.next();

  response.cookies.set(
    adminCookieName,
    refreshed.token,
    getAdminSessionCookieOptions(refreshed.expiresAt),
  );

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
