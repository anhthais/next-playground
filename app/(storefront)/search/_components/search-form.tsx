import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { parseCatalogSearch } from '@/features/catalog/search-params';

import { SearchControls } from './search-controls';

type SearchParams = Record<string, string | string[] | undefined>;

export async function SearchForm({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const search = parseCatalogSearch(await searchParams);
  return (
    <form
      action="/search"
      className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-y py-5 max-[760px]:grid-cols-1 [&>label]:grid [&>label]:gap-2 [&>label]:text-xs [&>label]:font-semibold [&>label]:text-muted-foreground"
      method="get"
    >
      <Label className="grid gap-2">
        <span>Search the catalog</span>
        <Input
          defaultValue={search.q}
          name="q"
          placeholder="Lamp, keyboard, shelf…"
          type="search"
        />
      </Label>
      <SearchControls search={search} />
      <input
        name="view"
        type="hidden"
        value={search.view}
      />
      <Button
        variant="default"
        type="submit"
      >
        Search
      </Button>
    </form>
  );
}
