'use client';

import { useActionState } from 'react';

import { useActionToast } from '@/components/action-toast/use-action-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updateInventoryAction } from '@/features/studio/actions';
import { initialStudioActionState, type StudioProduct } from '@/features/studio/types';

export function InventoryEditor({ product }: { product: StudioProduct }) {
  const [state, action, pending] = useActionState(updateInventoryAction, initialStudioActionState);
  useActionToast({
    id: `inventory:${product.id}`,
    pending,
    status: state.status,
    message: state.message,
    pendingMessage: 'Saving inventory…',
    successMessage: 'Inventory saved.',
  });
  return (
    <form
      action={action}
      className="grid content-start gap-4 rounded-2xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] [&_h2]:mb-1 [&_h2]:text-[1.35rem] [&_h2]:tracking-[-0.035em] [&_label]:grid [&_label]:gap-2 [&_label]:text-xs [&_label]:font-semibold [&_label]:text-muted-foreground [&_textarea]:min-h-28 [&_textarea]:resize-y [&_textarea]:py-[0.65rem] [&_p[aria-live]]:m-0 [&_p[aria-live]]:min-h-5 [&_p[aria-live]]:text-[0.8125rem] [&_p[aria-live]]:text-muted-foreground"
    >
      <h2>Inventory</h2>
      <input
        name="productId"
        type="hidden"
        value={product.id}
      />
      <Label className="grid gap-2">
        Available
        <Input
          defaultValue={product.availableQuantity}
          name="availableQuantity"
          type="number"
        />
      </Label>
      <Label className="grid gap-2">
        Low stock threshold
        <Input
          defaultValue={product.lowStockThreshold}
          name="lowStockThreshold"
          type="number"
        />
      </Label>
      <Button
        variant="outline"
        isDisabled={pending}
        type="submit"
      >
        Save inventory
      </Button>
    </form>
  );
}
