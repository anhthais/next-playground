export interface FetchPrinciple {
  number: string;
  title: string;
  detail: string;
}

export interface FetchStrategy {
  id: string;
  label: string;
  summary: string;
  timeline: readonly string[];
  code: string;
  useWhen: string;
}

export interface ShipCheck {
  label: string;
  detail: string;
}
