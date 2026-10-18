export interface StudioProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceAmount: number;
  status: 'draft' | 'published' | 'archived';
  categorySlug: string;
  updatedAt: Date;
  availableQuantity: number;
  lowStockThreshold: number;
}
export type StudioActionState = {
  status: 'idle' | 'success' | 'validation-error' | 'conflict' | 'forbidden' | 'failure';
  message?: string;
  fieldErrors?: Record<string, string[]>;
};
export const initialStudioActionState: StudioActionState = { status: 'idle' };
