import './globals.css';

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import { Suspense } from 'react';

import { DevSettings } from '@/components/dev-settings/dev-settings';
import { PageShell } from '@/components/page-shell/page-shell';
import { PreviewBanner } from '@/components/preview-banner/preview-banner';
import { AppProviders } from '@/components/providers/app-providers';
import { SiteFooter } from '@/components/site-footer/site-footer';
import { SiteHeader } from '@/components/site-header/site-header';
import { themeBootstrapScript } from '@/components/theme/theme-bootstrap';
import { serverEnv } from '@/lib/env/server';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(serverEnv.APP_URL),
  title: {
    default: 'Northstar Commerce',
    template: '%s | Northstar Commerce',
  },
  description: 'A production-shaped Next.js commerce systems lab.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      className={`${geistSans.variable} ${geistMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <Script
          id="appearance-bootstrap"
          strategy="beforeInteractive"
        >
          {themeBootstrapScript}
        </Script>
        <AppProviders>
          <PageShell>
            <div className="sticky top-0 z-40">
              <Suspense fallback={null}>
                <PreviewBanner />
              </Suspense>
              <SiteHeader />
            </div>
            {children}
            <SiteFooter />
          </PageShell>
          <DevSettings />
        </AppProviders>
      </body>
    </html>
  );
}
