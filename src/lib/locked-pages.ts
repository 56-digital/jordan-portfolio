// Case studies that sit behind a password. Their content is stripped from the
// homepage payload, their logos link straight to /work/<slug>, and
// src/middleware.ts asks for a password before serving those pages.
// To unlock a page for everyone, remove its slug here and redeploy.
export const LOCKED_SLUGS = ['golden-globes', 'dick-clark-productions'] as const;

export const UNLOCK_COOKIE = 'jp_unlock';

export function isLockedSlug(slug: string): boolean {
  return (LOCKED_SLUGS as readonly string[]).includes(slug.toLowerCase());
}

export function lockedSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/i);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]).toLowerCase();
  return isLockedSlug(slug) ? slug : null;
}

// The cookie holds a hash of the password, never the password itself.
// Changing PAGE_PASSWORD in Vercel signs everyone out.
export async function unlockToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`jp-portfolio-unlock:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function safeNextPath(next: string | null | undefined): string {
  if (!next) return '/';
  return lockedSlugFromPath(next) ? next : '/';
}
