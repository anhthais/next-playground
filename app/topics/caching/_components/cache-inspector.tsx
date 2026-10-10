'use client';

import { useState } from 'react';
import { InteractiveNotebook } from '@/components/ui/interactive-notebook';
import { layers } from '../_lib/content';
import type { CacheEvent, LayerState, NavigationType, ResourceProfile } from '../_lib/types';

const profiles: readonly ResourceProfile[] = ['public', 'personalized'];
const events: readonly CacheEvent[] = ['none', 'tag', 'path', 'mutation'];
const navigations: readonly NavigationType[] = ['hard', 'client'];

function stateFor(layer: string, profile: ResourceProfile, event: CacheEvent, navigation: NavigationType): LayerState {
  if (profile === 'personalized' && ['data', 'route', 'http'].includes(layer)) return 'bypassed';
  if (layer === 'request') return 'request-only';
  if (event === 'tag' && layer === 'data') return 'invalidated';
  if (event === 'path' && ['route', 'router'].includes(layer)) return 'invalidated';
  if (event === 'mutation' && ['data', 'route', 'router'].includes(layer)) return 'stale';
  if (navigation === 'client' && layer === 'router') return 'reusable';
  return 'reusable';
}

export function CacheInspector() {
  const [profile, setProfile] = useState<ResourceProfile>('public');
  const [event, setEvent] = useState<CacheEvent>('none');
  const [navigation, setNavigation] = useState<NavigationType>('hard');
  return (
    <InteractiveNotebook
      description="Change the resource contract, invalidation event, and navigation type. This models ownership; it does not inspect a live Next.js cache."
      heading="Trace freshness through layers."
      id="cache-inspector"
      label="Cache inspector"
    >
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="grid gap-5">
          {[
            [profiles, profile, setProfile, 'Resource'],
            [events, event, setEvent, 'Event'],
            [navigations, navigation, setNavigation, 'Navigation'],
          ].map(([values, selected, update, label]) => (
            <fieldset key={String(label)}>
              <legend className="font-mono text-[10px] uppercase tracking-[0.12em] text-workbench-faint">
                {String(label)}
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(values as string[]).map((value) => (
                  <button
                    aria-pressed={selected === value}
                    className="rounded-lg border border-workbench-line px-3 py-2 text-sm capitalize focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft"
                    key={value}
                    onClick={() => (update as (value: never) => void)(value as never)}
                    type="button"
                  >
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="rounded-xl border border-workbench-line bg-workbench-surface p-5">
          <p aria-live="polite" className="font-mono text-[11px] text-accent">
            {profile} resource · {event} event · {navigation} navigation
          </p>
          <ul className="mt-5 divide-y divide-workbench-line">
            {layers.map((layer) => (
              <li className="flex items-center justify-between gap-4 py-4" key={layer.id}>
                <span className="text-sm">{layer.label}</span>
                <strong className="font-mono text-[10px] uppercase text-workbench-muted">
                  {stateFor(layer.id, profile, event, navigation)}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </InteractiveNotebook>
  );
}
