import 'server-only';

import { cookies } from 'next/headers';

import { serverEnv } from '@/lib/env/server';

export const labScenarioCookie = 'northstar:lab-scenario';
export const labScenarios = [
  'reviews-delay',
  'recommendations-delay',
  'reviews-fail',
  'recommendations-fail',
] as const;

export type LabScenario = (typeof labScenarios)[number];
type Boundary = 'reviews' | 'recommendations';

export async function readLabScenario(): Promise<LabScenario | null> {
  if (!serverEnv.LABS_ENABLED) {
    return null;
  }

  const value = (await cookies()).get(labScenarioCookie)?.value;
  return labScenarios.includes(value as LabScenario) ? (value as LabScenario) : null;
}

export async function applyLabScenario(
  boundary: Boundary,
  scenario: LabScenario | null,
): Promise<void> {
  if (!scenario || !scenario.startsWith(boundary)) {
    return;
  }
  if (scenario.endsWith('-delay')) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return;
  }

  throw new Error(`The ${boundary} lab boundary was intentionally interrupted.`);
}
