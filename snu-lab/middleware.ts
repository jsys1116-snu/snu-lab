import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // Next.js가 페이지를 렌더링하며 만드는 필수 인라인 스크립트/스타일에만
  // 응답별 일회용 nonce를 부여한다. unsafe-inline/unsafe-eval은 허용하지 않는다.
  const nonce = btoa(crypto.randomUUID());

  const csp = [
    "default-src 'self'",
    "script-src 'self' 'nonce-" + nonce + "' 'strict-dynamic'",
    "style-src 'self' 'nonce-" + nonce + "'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "form-action 'self'",
    "base-uri 'self'"
  ].join("; ");

  // Next.js가 nonce를 읽어 자신이 생성하는 script/style 태그에 적용할 수 있도록
  // 내부 요청 헤더로 전달한다.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);
  const response = NextResponse.next({
    request: { headers: requestHeaders }
  });
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  const isRetiredAdminPath =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/api/admin" ||
    pathname.startsWith("/api/admin/") ||
    pathname === "/studio-7f29" ||
    pathname.startsWith("/studio-7f29/");

  if (isRetiredAdminPath) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return new NextResponse("Not Found", { status: 404, headers: response.headers });
  }
  return response;
}

export const config = {
  matcher: ["/:path*"]
};
