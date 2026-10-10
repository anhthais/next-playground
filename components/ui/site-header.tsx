import Link from 'next/link';
import { ThemeSwitcher } from '@/components/theme/theme-switcher';

interface SiteHeaderProps {
  section?: string;
}

export function SiteHeader({ section = 'Index' }: SiteHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-line">
      <Link
        className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        href="/"
      >
        <span className="grid size-7 place-items-center rounded-full bg-accent font-mono text-[11px] font-semibold text-accent-foreground transition-transform duration-200 group-hover:rotate-6 motion-reduce:transition-none">
          N/
        </span>
        <span className="text-sm font-semibold tracking-[-0.02em]">next/playground</span>
      </Link>

      <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-faint sm:gap-5">
        <span className="text-ink">{section}</span>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
