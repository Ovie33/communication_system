import { verifyJwt } from '@/lib/jwt';
import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/student', '/lecturer', '/admin'];

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value || '';
  const { pathname } = req.nextUrl;

  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    const valid = verifyJwt(token);
    if (!valid) return NextResponse.redirect(new URL('/login', req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/student/:path*', '/lecturer/:path*', '/admin/:path*'] };