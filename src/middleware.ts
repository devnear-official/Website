// Protects the client portal and admin area.
// Off by default so the placeholder screens can be viewed. Set AUTH_ENABLED=true in .env.local
// once src/lib/auth is connected; then visitors without a session cookie go to /login.
import { NextResponse, type NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  if (process.env.AUTH_ENABLED !== 'true') return NextResponse.next();
  if (req.cookies.get('dn-session')) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = '/login';
  url.searchParams.set('next', req.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export const config = { matcher: ['/portal/:path*', '/admin/:path*'] };
