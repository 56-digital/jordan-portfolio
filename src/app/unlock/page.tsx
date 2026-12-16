import type { Metadata } from 'next';

import { PageNav } from '@/components/page-nav';
import { safeNextPath } from '@/lib/locked-pages';
import { DEFAULT_CONTACT_EMAIL } from '@/lib/site';
import { getPortfolioContent } from '@/sanity/lib';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Password required | Jordan Sowunmi',
  robots: { index: false, follow: false }
};

interface UnlockPageProps {
  searchParams: Promise<{ next?: string; error?: string }>;
}

export default async function UnlockPage({ searchParams }: UnlockPageProps) {
  const { next, error } = await searchParams;
  const nextPath = safeNextPath(next);
  const content = await getPortfolioContent();
  const contactEmail = content.contactEmail || DEFAULT_CONTACT_EMAIL;

  return (
    <div className="work-page unlock-page">
      <PageNav />
      <main className="unlock-content">
        <h1 className="unlock-title">Password required</h1>
        <p className="unlock-copy">
          This work isn&rsquo;t public yet. Enter the password to view it, or email{' '}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> for access.
        </p>
        <form className="unlock-form" method="POST" action="/api/unlock">
          <input type="hidden" name="next" value={nextPath} />
          <input
            className="unlock-input"
            type="password"
            name="password"
            aria-label="Password"
            placeholder="Password"
            autoComplete="current-password"
            required
            autoFocus
          />
          <button className="unlock-button" type="submit">View</button>
        </form>
        {error ? <p className="unlock-error" role="alert">That password didn&rsquo;t work. Try again.</p> : null}
      </main>
    </div>
  );
}
