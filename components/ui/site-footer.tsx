export function SiteFooter() {
  return (
    <footer className="grid gap-5 border-t border-line px-5 py-8 text-sm text-muted sm:grid-cols-2 sm:items-end sm:px-7">
      <p className="max-w-sm leading-6">
        Production-shaped notes for engineers who learn by reading, changing, and shipping real code.
      </p>
      <div className="font-mono text-[11px] uppercase tracking-[0.12em] sm:text-right">
        <p>Next.js 16 · React 19 · TypeScript</p>
        <p className="mt-1 text-faint">Built as a living curriculum</p>
      </div>
    </footer>
  );
}
