export type ResourceProfile = 'public' | 'personalized';
export type CacheEvent = 'none' | 'tag' | 'path' | 'mutation';
export type NavigationType = 'hard' | 'client';
export type LayerState = 'reusable' | 'stale' | 'invalidated' | 'bypassed' | 'request-only';

export interface CacheLayer {
  id: string;
  label: string;
  owner: string;
}
