import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  const path = req.nextUrl.pathname;

  const isPrivate = path.startsWith("/private");
  const isPublic = path === "/" || path === "/home";

  if (isPrivate && !token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (token && isPublic) {
    return NextResponse.redirect(new URL("/private/home", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/private/:path*", "/", "/home"],
};

