import { z } from 'zod';

export const catalogWebhookSchema = z
  .object({
    type: z.enum(['product.updated', 'inventory.updated']),
    productId: z.uuid(),
  })
  .strict();

export type CatalogWebhook = z.infer<typeof catalogWebhookSchema>;
