import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

import type { StockState } from '../types';

const labels: Record<StockState, string> = {
  'in-stock': 'In stock',
  'low-stock': 'Low stock',
  'sold-out': 'Sold out',
};

export function StockStatus({ stock }: { stock: StockState }) {
  return (
    <Badge
      className={cn(stock === 'sold-out' ? 'text-muted-foreground' : 'text-signal')}
      variant={stock === 'sold-out' ? 'destructive' : 'secondary'}
    >
      {labels[stock]}
    </Badge>
  );
}
