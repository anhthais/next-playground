import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectItem } from '@/components/ui/select';
import type { CatalogSearch, CatalogSort } from '@/features/catalog/types';

const sortOptions: Array<{ value: CatalogSort; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'newest', label: 'Newest' },
];

export function SearchControls({ search }: { search: CatalogSearch }) {
  return (
    <div className="col-span-full grid grid-cols-2 gap-4 max-[760px]:grid-cols-1 [&_label]:grid [&_label]:gap-2 [&_label]:text-xs [&_label]:font-semibold [&_label]:text-muted-foreground">
      <Label className="grid gap-2">
        <span>Category slug</span>
        <Input
          defaultValue={search.category ?? ''}
          name="category"
          placeholder="lighting"
          type="search"
        />
      </Label>
      <div className="grid min-w-0 gap-2">
        <Label
          htmlFor="search-sort"
          className="text-xs font-semibold text-muted-foreground"
        >
          Sort
        </Label>
        <Select
          key={search.sort}
          aria-label="Sort"
          name="sort"
          defaultSelectedKey={search.sort}
          className="w-full"
        >
          {sortOptions.map((option) => (
            <SelectItem
              key={option.value}
              id={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </Select>
      </div>
    </div>
  );
}
