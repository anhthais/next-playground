'use client';

import { useActionState } from 'react';

import { ActionFeedback } from '@/components/action-feedback/action-feedback';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { updateInventoryAction } from '../actions';
import { initialStudioActionState, type StudioProduct } from '../types';

export function InventoryEditor({ product }: { product: StudioProduct }) {
  const [state, action, pending] = useActionState(updateInventoryAction, initialStudioActionState);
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
      <ActionFeedback
        key={`${state.status}:${state.message ?? ''}`}
        message={pending ? 'Saving inventory…' : state.message}
        status={pending ? 'pending' : state.status}
      />
    </form>
  );
}
