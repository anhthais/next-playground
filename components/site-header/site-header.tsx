import Link from 'next/link';
import { Suspense } from 'react';

import { navigationLinks } from './navigation-state';
import { SiteNavigation } from './site-navigation';
import styles from './site-navigation.module.css';

export function SiteHeader() {
  return (
    <Suspense fallback={<SiteHeaderFallback />}>
      <SiteNavigation />
    </Suspense>
  );
}

function SiteHeaderFallback() {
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
          {navigationLinks.map(({ href, label }) => (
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
