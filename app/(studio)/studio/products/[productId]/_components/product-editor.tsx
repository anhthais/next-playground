'use client';

import { useActionState } from 'react';

import { useActionToast } from '@/components/action-toast/use-action-toast';
import { Button } from '@/components/ui/button';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectItem } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { enableProductPreviewAction, updateProductAction } from '@/features/studio/actions';
import { initialStudioActionState, type StudioProduct } from '@/features/studio/types';

const statusOptions = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' },
] as const;

export function ProductEditor({ product }: { product: StudioProduct }) {
  const [state, action, pending] = useActionState(updateProductAction, initialStudioActionState);
  useActionToast({
    id: `product:${product.id}`,
    pending,
    status: state.status,
    message: state.message,
    pendingMessage: 'Saving product…',
    successMessage: 'Product saved.',
  });
  return (
    <div className="grid content-start gap-3">
      <form
        action={action}
        className="grid content-start gap-4 rounded-2xl border bg-surface p-[clamp(1.25rem,3vw,2rem)] [&_h2]:mb-1 [&_h2]:text-[1.35rem] [&_h2]:tracking-[-0.035em] [&_label]:grid [&_label]:gap-2 [&_label]:text-xs [&_label]:font-semibold [&_label]:text-muted-foreground [&_textarea]:min-h-28 [&_textarea]:resize-y [&_textarea]:py-[0.65rem] [&_p[aria-live]]:m-0 [&_p[aria-live]]:min-h-5 [&_p[aria-live]]:text-[0.8125rem] [&_p[aria-live]]:text-muted-foreground"
      >
        <h2>Product details</h2>
        <input
          name="id"
          type="hidden"
          value={product.id}
        />
        <input
          name="version"
          type="hidden"
          value={product.updatedAt.toISOString()}
        />
        <Label className="grid gap-2">
          Name
          <Input
            aria-invalid={Boolean(state.fieldErrors?.name?.length)}
            defaultValue={product.name}
            name="name"
          />
          {state.fieldErrors?.name?.map((error) => (
            <FieldError key={error}>{error}</FieldError>
          ))}
        </Label>
        <Label className="grid gap-2">
          Description
          <Textarea
            aria-invalid={Boolean(state.fieldErrors?.description?.length)}
            defaultValue={product.description}
            name="description"
          />
          {state.fieldErrors?.description?.map((error) => (
            <FieldError key={error}>{error}</FieldError>
          ))}
        </Label>
        <Label className="grid gap-2">
          Price cents
          <Input
            aria-invalid={Boolean(state.fieldErrors?.priceAmount?.length)}
            defaultValue={product.priceAmount}
            name="priceAmount"
            type="number"
          />
          {state.fieldErrors?.priceAmount?.map((error) => (
            <FieldError key={error}>{error}</FieldError>
          ))}
        </Label>
        <Select
          label="Status"
          name="status"
          defaultSelectedKey={product.status}
          aria-invalid={Boolean(state.fieldErrors?.status?.length)}
          className="w-full"
        >
          {statusOptions.map((option) => (
            <SelectItem
              key={option.value}
              id={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </Select>
        {state.fieldErrors?.status?.map((error) => (
          <FieldError key={error}>{error}</FieldError>
        ))}
        <Button
          variant="default"
          isDisabled={pending}
          type="submit"
        >
          Save product
        </Button>
      </form>
      <form
        action={enableProductPreviewAction}
        className="grid gap-3"
      >
        <input
          name="productId"
          type="hidden"
          value={product.id}
        />
        <Button
          variant="outline"
          type="submit"
        >
          Preview product
        </Button>
      </form>
    </div>
  );
}
