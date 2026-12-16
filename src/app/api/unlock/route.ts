import { NextRequest, NextResponse } from 'next/server';

import { safeNextPath, UNLOCK_COOKIE, unlockToken } from '@/lib/locked-pages';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const attempt = String(form.get('password') ?? '');
  const nextPath = safeNextPath(String(form.get('next') ?? ''));
  const password = process.env.PAGE_PASSWORD;

  if (!password || attempt !== password) {
    const url = new URL('/unlock', request.url);
    url.searchParams.set('next', nextPath);
    url.searchParams.set('error', '1');
    return NextResponse.redirect(url, 303);
  }

  const response = NextResponse.redirect(new URL(nextPath, request.url), 303);
  response.cookies.set(UNLOCK_COOKIE, await unlockToken(password), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30
  });
  return response;
}
