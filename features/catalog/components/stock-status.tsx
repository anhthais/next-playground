import { Badge } from '@/components/ui/badge';

import type { StockState } from '../types';

const labels: Record<StockState, string> = {
  'in-stock': 'In stock',
  'low-stock': 'Low stock',
  'sold-out': 'Sold out',
};

export function StockStatus({ stock }: { stock: StockState }) {
  return (
    <Badge
      className={`stock-status stock-status-${stock}`}
      variant={stock === 'sold-out' ? 'destructive' : 'secondary'}
    >
      {labels[stock]}
    </Badge>
  );
}
