import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';

import { buttonVariants } from '@/components/button/button-variants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { listStudioProducts } from '@/features/studio/repository';
import { verifySession } from '@/lib/auth/dal';
import { cn } from '@/lib/utils';

import { StudioIndexSkeleton } from './_components/studio-index-skeleton';

const studioPageSize = 12;

export default function StudioPage({ searchParams }: PageProps<'/studio'>) {
  return (
    <Suspense fallback={<StudioIndexSkeleton />}>
      <StudioContent searchParams={searchParams} />
    </Suspense>
  );
}

async function StudioContent({ searchParams }: Pick<PageProps<'/studio'>, 'searchParams'>) {
  const viewer = await verifySession();
  if (!viewer) {
    redirect('/?access=sign-in-required');
  }
  if (viewer.role !== 'admin') {
    redirect('/?access=admin-required');
  }

  const products = await listStudioProducts();
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim().slice(0, 100) ?? '';
  const matchingProducts = query
    ? products.filter((product) => product.name.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
    : products;
  const requestedPage = typeof params.page === 'string' && /^\d{1,6}$/.test(params.page)
    ? Math.max(1, Number(params.page))
    : 1;
  const pageCount = Math.max(1, Math.ceil(matchingProducts.length / studioPageSize));
  const page = Math.min(requestedPage, pageCount);
  const pageProducts = matchingProducts.slice((page - 1) * studioPageSize, page * studioPageSize);
  const pageHref = (target: number) => {
    const search = new URLSearchParams();
    if (query) {
      search.set('q', query);
    }
    if (target > 1) {
      search.set('page', String(target));
    }
    const suffix = search.toString();
    return `/studio${suffix ? `?${suffix}` : ''}#products`;
  };

  return (
    <section className="grid content-start gap-5 [&_h1]:m-0">
      <h1>Product</h1>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <form action="/studio" className="flex w-full max-w-xl items-center gap-2" key={query} role="search">
          <Input aria-label="Search products by name" defaultValue={query} name="q" placeholder="Search products by name…" type="search" />
          <Button type="submit" variant="secondary">Search</Button>
          {query ? <Link className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'shrink-0')} href="/studio#products">Clear</Link> : null}
        </form>
        <Link className={cn(buttonVariants(), 'shrink-0')} href="/studio/products/new">
          Add product <span aria-hidden="true">＋</span>
        </Link>
      </div>
      <div className="flex items-center justify-between gap-3" id="products">
        <h2 className="m-0 text-lg">Products</h2>
        <span className="text-sm text-muted-foreground">{matchingProducts.length} {matchingProducts.length === 1 ? 'product' : 'products'}</span>
      </div>
      {pageProducts.length ? <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {pageProducts.map((product) => (
          <li
            className="overflow-hidden rounded-xl border bg-surface transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_0.6rem_1.4rem_rgb(var(--shadow)/0.08)] [&_a]:font-semibold [&_a]:text-foreground [&_a]:no-underline [&_a:hover]:text-primary"
            key={product.id}
          >
            <Link className="grid" href={`/studio/products/${product.id}`}>
              <div className="relative aspect-[4/3] bg-muted">{product.imagePath ? <Image alt="" className="object-cover" fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" src={product.imagePath} /> : null}</div>
              <div className="flex min-w-0 items-center justify-between gap-2 p-3"><span className="truncate text-sm">{product.name}</span><span className="shrink-0 rounded-full bg-[var(--signal-soft)] px-2 py-1 font-mono text-[0.55rem] font-bold tracking-[0.05em] text-signal uppercase">{product.status}</span></div>
            </Link>
          </li>
        ))}
      </ul> : <p className="m-0 rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">{query ? `No products found for “${query}”.` : 'No products yet.'}</p>}
      <nav aria-label="Product pages" className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm">
        <p className="m-0 text-muted-foreground">Showing {matchingProducts.length ? (page - 1) * studioPageSize + 1 : 0}–{Math.min(page * studioPageSize, matchingProducts.length)} of {matchingProducts.length}</p>
        <div className="flex items-center gap-2">
          {page > 1 ? (
            <Link className={buttonVariants({ variant: 'outline', size: 'sm' })} href={pageHref(page - 1)}>Previous</Link>
          ) : (
            <span aria-disabled="true" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'opacity-50')}>Previous</span>
          )}
          <span aria-current="page" className="px-2 text-muted-foreground">Page {page} of {pageCount}</span>
          {page < pageCount ? (
            <Link className={buttonVariants({ variant: 'outline', size: 'sm' })} href={pageHref(page + 1)}>Next</Link>
          ) : (
            <span aria-disabled="true" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'opacity-50')}>Next</span>
          )}
        </div>
      </nav>
    </section>
  );
}
