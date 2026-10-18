'use client';

import { MenuIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

import {
  navigationDestination,
  navigationLinks,
  QUICK_VIEW_EVENT,
} from './navigation-state';
import styles from './site-navigation.module.css';
import { useNavigationStore } from './site-navigation-store';

export function SiteNavigation() {
  const pathname = usePathname();
  const [interceptedQuickView, setInterceptedQuickView] = useState(false);
  const selected = navigationDestination(pathname, interceptedQuickView);
  const headerMode = useNavigationStore((state) => state.headerMode);
  const setHeaderMode = useNavigationStore((state) => state.setHeaderMode);
  const open = useNavigationStore((state) => state.mobileOpen);
  const setOpen = useNavigationStore((state) => state.setMobileOpen);
  const closeMobile = useNavigationStore((state) => state.closeMobile);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const onQuickView = (event: Event) => {
      setInterceptedQuickView((event as CustomEvent<boolean>).detail);
    };
    window.addEventListener(QUICK_VIEW_EVENT, onQuickView);
    return () => window.removeEventListener(QUICK_VIEW_EVENT, onQuickView);
  }, []);

  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      const y = window.scrollY;
      const nextMode = y < 24 ? 'top' : 'compact';
      setHeaderMode(nextMode);
    };

    handleScroll();

    const onScroll = () => {
      if (frame) {
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = 0;
        handleScroll();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, [setHeaderMode]);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      closeMobile();
    }
  }, [closeMobile, pathname]);

  return (
    <header className={styles.outer}>
      <div
        className={styles.bar}
        data-mode={headerMode}
      >
        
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
          className={styles.desktopNav}
        >
          {navigationLinks.map(({ href, label }) => (
            <Link
              aria-current={selected === href ? 'page' : undefined}
              className={selected === href ? styles.active : undefined}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <SheetTrigger
          isOpen={open}
          onOpenChange={setOpen}
        >
          <Button
            aria-label="Open navigation menu"
            className={styles.menuButton}
            type="button"
            variant="outline"
          >
            <MenuIcon />
          </Button>
          <SheetContent
            aria-label="Navigation menu"
            side="left"
            className={styles.drawer}
          >
            <SheetHeader>
              <SheetTitle>Explore Northstar</SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Mobile navigation"
              className={styles.drawerNav}
            >
              {navigationLinks.map(({ href, label }) => (
                <Link
                  aria-current={selected === href ? 'page' : undefined}
                  className={selected === href ? styles.active : undefined}
                  href={href}
                  key={href}
                  onClick={closeMobile}
                >
                  {label}
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </nav>
          </SheetContent>
        </SheetTrigger>
      </div>
      <noscript>
        <nav
          aria-label="Mobile navigation"
          className={styles.fallbackNav}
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
      </noscript>
    </header>
  );
}
