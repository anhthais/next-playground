export interface OptimizationPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface ImageStrategy {
  id: 'fill' | 'intrinsic';
  label: string;
  description: string;
  implementation: string;
  geometry: string;
  risk: string;
  browserDecision: string;
}
