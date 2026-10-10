import type { ImageStrategy, OptimizationPrinciple } from './types';

export const principles = [
  { number: '01', title: 'Reserve space', detail: 'Prevent layout shift' },
  { number: '02', title: 'Send the right bytes', detail: 'Responsive sizing' },
  { number: '03', title: 'Load intentfully', detail: 'Prioritize above-fold' },
] as const satisfies readonly OptimizationPrinciple[];

export const imageStrategies = [
  {
    id: 'fill',
    label: 'fill',
    description: 'Use when the parent owns the geometry',
    implementation: 'position: relative + object-fit',
    geometry: 'Parent: aspect-ratio 1.55',
    risk: 'No parent height → zero-height media',
    browserDecision: 'Choose a candidate from sizes',
  },
  {
    id: 'intrinsic',
    label: 'width / height',
    description: 'Use when the asset owns its geometry',
    implementation: 'reserves intrinsic aspect ratio',
    geometry: 'Image: 1200 × 774 intrinsic box',
    risk: 'Wrong dimensions → visible reflow',
    browserDecision: 'Choose a candidate from slot width',
  },
] as const satisfies readonly ImageStrategy[];

export const shippingSteps = [
  { title: 'Measure', detail: 'Run Lighthouse on a throttled mobile profile.' },
  {
    title: 'Inspect',
    detail: 'Check preload, image width, format, and font requests.',
  },
  {
    title: 'Protect',
    detail: 'Set budgets and watch real-user Core Web Vitals.',
  },
] as const;
