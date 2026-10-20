export interface StudioProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceAmount: number;
  status: 'draft' | 'published' | 'archived';
  version: number;
  categorySlug: string;
  imagePath: string | null;
  updatedAt: Date;
  availableQuantity: number;
  lowStockThreshold: number;
}

export interface StudioCategory {
  slug: string;
  name: string;
}

export interface StudioImage {
  path: string;
  alt: string;
  width: number;
  height: number;
}

export type StudioActionState = {
  status: 'idle' | 'success' | 'validation-error' | 'conflict' | 'forbidden' | 'failure';
  message?: string;
  fieldErrors?: Record<string, string[]>;
};
export const initialStudioActionState: StudioActionState = { status: 'idle' };
