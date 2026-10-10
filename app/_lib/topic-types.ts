export type TopicStatus = 'available' | 'planned';

export interface TopicDefinition {
  slug: string;
  number: number;
  category: string;
  title: string;
  summary: string;
  href: `/topics/${string}`;
  status: TopicStatus;
}
