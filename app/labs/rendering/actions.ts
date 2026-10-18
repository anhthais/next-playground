'use server';

import { cookies } from 'next/headers';

import { type LabScenario, labScenarioCookie, labScenarios } from '@/features/labs/scenario';
import { serverEnv } from '@/lib/env/server';

export async function setLabScenario(formData: FormData) {
  if (!serverEnv.LABS_ENABLED) {
    return;
  }
  const scenario = formData.get('scenario');
  if (typeof scenario !== 'string') {
    return;
  }
  if (scenario !== 'normal' && !labScenarios.includes(scenario as LabScenario)) {
    return;
  }

  const store = await cookies();
  if (scenario === 'normal') {
    store.delete(labScenarioCookie);
  } else {
    store.set(labScenarioCookie, scenario, { httpOnly: true, sameSite: 'lax', path: '/' });
  }
}
