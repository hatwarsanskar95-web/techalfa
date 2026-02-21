import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@insforge/nextjs/server';

export default async function middleware(req: any) {
  const { userId } = await auth();
  const { pathname } = req.nextUrl;

  const publicRoutes = ['/', '/login'];
  const isPublicRoute = publicRoutes.includes(pathname) || pathname.startsWith('/api/auth');

  if (!userId && !isPublicRoute) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Auto-redirect from root to dashboard if logged in
  if (userId && pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
