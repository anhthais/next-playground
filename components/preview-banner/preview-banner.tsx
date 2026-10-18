import { draftMode } from 'next/headers';

import { Button } from '@/components/ui/button';

export async function PreviewBanner() {
  const { isEnabled } = await draftMode();

  if (!isEnabled) {
    return null;
  }

  return (
    <aside className="flex items-center justify-between gap-4 rounded-b-xl border-b border-line-strong bg-accent-soft px-[max(1rem,calc((100vw-76rem)/2))] py-3 text-foreground">
      <p className="m-0 flex gap-3 text-[0.8125rem]">
        <strong>Draft preview</strong>
        <span className="text-muted-foreground">Unpublished product data is uncached.</span>
      </p>
      <form
        action="/api/draft/disable"
        method="post"
      >
        <Button
          variant="outline"
          type="submit"
        >
          Exit preview
        </Button>
      </form>
    </aside>
  );
}
