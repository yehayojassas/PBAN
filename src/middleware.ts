import { NextResponse, type NextRequest } from "next/server";
import { COOKIE } from "@/lib/staff/cookie";

/** Protège /staff/* : redirige vers /staff/login si pas de session. */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/staff/login")) return NextResponse.next();

  const a = req.cookies.get(COOKIE)?.value;
  if (!a) {
    const url = req.nextUrl.clone();
    url.pathname = "/staff/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/staff/:path*"],
};
