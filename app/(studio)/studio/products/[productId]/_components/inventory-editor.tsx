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
      className="studio-form"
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
