export type PlannerMode = 'block' | 'stream' | 'error';

export interface PlannerRegion {
  id: 'navigation' | 'primary' | 'activity';
  label: string;
  duration: number;
  description: string;
}

export interface StreamingPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface ShipCheck {
  label: string;
  detail: string;
}
