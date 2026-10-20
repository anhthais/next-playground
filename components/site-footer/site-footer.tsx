import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="mt-auto grid grid-cols-[minmax(0,2fr)_repeat(2,minmax(8rem,1fr))] gap-[clamp(1.5rem,4vw,4rem)] border-t border-border py-10 pb-20 text-[0.8125rem] leading-normal text-muted-foreground [&>*]:min-w-0 [&_a]:text-muted-foreground [&_a]:transition-[color,transform] [&_a]:duration-200 [&_a:hover]:translate-x-0.5 [&_a:hover]:text-primary [&_nav]:grid [&_nav]:content-start [&_nav]:justify-items-start [&_nav]:gap-[0.7rem] [&_p]:m-0 [&_p]:w-full [&_strong]:text-sm [&_strong]:text-foreground max-[760px]:grid-cols-2">
      <div className="grid content-start justify-items-start gap-[0.7rem] max-[760px]:col-span-full">
        <strong>Northstar Commerce</strong>
        <p>Thoughtful tools for focused work. A living commerce systems lab.</p>
      </div>
      <nav aria-label="Footer shop links">
        <strong>Explore</strong>
        <Link href="/">Shop</Link>
        <Link href="/search">Search</Link>
        <Link href="/cart">Cart</Link>
      </nav>
      <nav aria-label="Footer systems links">
        <strong>Systems</strong>
        <Link href="/account">Account</Link>
      </nav>
    </footer>
  );
}
