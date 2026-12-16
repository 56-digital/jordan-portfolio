import { NextRequest, NextResponse } from 'next/server';

import { lockedSlugFromPath, UNLOCK_COOKIE, unlockToken } from '@/lib/locked-pages';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!lockedSlugFromPath(pathname)) return NextResponse.next();

  const password = process.env.PAGE_PASSWORD;
  const cookie = request.cookies.get(UNLOCK_COOKIE)?.value;

  // No password set means the pages stay locked for everyone.
  if (password && cookie && cookie === (await unlockToken(password))) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = '/unlock';
  url.search = `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/work/:path*']
};
