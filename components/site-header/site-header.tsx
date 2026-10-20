import Link from 'next/link';
import { Suspense } from 'react';

import { verifySession } from '@/lib/auth/dal';

import { navigationLinks } from './navigation-state';
import { SiteNavigation } from './site-navigation';
import styles from './site-navigation.module.css';

export function SiteHeader() {
  return (
    <Suspense fallback={<SiteHeaderFallback isAdmin={false} />}>
      <SiteHeaderContent />
    </Suspense>
  );
}

async function SiteHeaderContent() {
  const viewer = await verifySession();
  const isAdmin = viewer?.role === 'admin';

  return (
    <>
      <SiteNavigation isAdmin={isAdmin} />
      <noscript>
        <SiteHeaderFallback isAdmin={isAdmin} />
      </noscript>
    </>
  );
}

function SiteHeaderFallback({ isAdmin }: { isAdmin: boolean }) {
  const visibleLinks = navigationLinks.filter(({ href }) => href !== '/studio' || isAdmin);
  return (
    <header className={styles.outer}>
      <div className={styles.bar}>
        <Link
          className={styles.brand}
          href="/"
        >
          <span
            aria-hidden="true"
            className={styles.mark}
          >
            N
          </span>
          <span>Northstar</span>
        </Link>
        <nav
          aria-label="Primary navigation"
          className={styles.fallbackLinks}
        >
          {visibleLinks.map(({ href, label }) => (
            <Link
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
