export type MutationMode = 'confirmed' | 'optimistic';

export type MutationOutcome = 'success' | 'validation' | 'conflict' | 'transient-error';

export interface MutationPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface ShipCheck {
  label: string;
  detail: string;
}
