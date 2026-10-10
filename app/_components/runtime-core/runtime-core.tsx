'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';
import {
  clampRuntimeCoreRotation,
  runtimeCoreInteraction,
  type RuntimeCoreInteractionState,
} from './runtime-core-config';
import { RuntimeCorePoster } from './runtime-core-poster';

const RuntimeCoreScene = dynamic(() => import('./runtime-core-scene').then((module) => module.RuntimeCoreScene), {
  loading: () => <RuntimeCorePoster />,
  ssr: false,
});

function subscribeToMediaQuery(query: string, onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(query);
  mediaQuery.addEventListener('change', onStoreChange);

  return () => mediaQuery.removeEventListener('change', onStoreChange);
}

function useMediaQuery(query: string, serverValue: boolean) {
  const subscribe = useCallback((onStoreChange: () => void) => subscribeToMediaQuery(query, onStoreChange), [query]);
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  const getServerSnapshot = useCallback(() => serverValue, [serverValue]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function supportsWebGl() {
  try {
    const canvas = document.createElement('canvas');

    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function subscribeToWebGl() {
  return () => undefined;
}

function useWebGlSupport() {
  return useSyncExternalStore(subscribeToWebGl, supportsWebGl, () => false);
}

export function RuntimeCore() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const interactionRef = useRef<RuntimeCoreInteractionState>({
    dragRotation: { x: 0, y: 0 },
    isDragging: false,
  });
  const scrollResponseRef = useRef(0);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', true);
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)', false);
  const webGlSupported = useWebGlSupport();

  useEffect(() => {
    const stage = stageRef.current;
    if (stage === null) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry?.isIntersecting ?? false);
      },
      { threshold: 0.08 },
    );

    observer.observe(stage);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateScrollResponse = () => {
      const stage = stageRef.current;
      if (stage === null) return;

      const rect = stage.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const stageCenter = rect.top + rect.height * 0.5;
      const distance = Math.abs(stageCenter - viewportCenter);

      scrollResponseRef.current = Math.min(distance / window.innerHeight, 1);
    };

    updateScrollResponse();
    window.addEventListener('scroll', updateScrollResponse, { passive: true });
    window.addEventListener('resize', updateScrollResponse);

    return () => {
      window.removeEventListener('scroll', updateScrollResponse);
      window.removeEventListener('resize', updateScrollResponse);
    };
  }, []);

  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!finePointer) return;

    interactionRef.current.isDragging = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const updateDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!finePointer || !interactionRef.current.isDragging) return;

    interactionRef.current.dragRotation.y = clampRuntimeCoreRotation(
      interactionRef.current.dragRotation.y + event.movementX * runtimeCoreInteraction.dragSensitivity,
      'y',
    );
    interactionRef.current.dragRotation.x = clampRuntimeCoreRotation(
      interactionRef.current.dragRotation.x + event.movementY * runtimeCoreInteraction.dragSensitivity,
      'x',
    );
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    interactionRef.current.isDragging = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const shouldRenderScene = webGlSupported && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className={`runtime-core-stage ${finePointer ? 'runtime-core-stage--interactive' : ''}`}
      onPointerCancel={endDrag}
      onPointerDown={beginDrag}
      onPointerMove={updateDrag}
      onPointerUp={endDrag}
      ref={stageRef}
    >
      {shouldRenderScene ? (
        <RuntimeCoreScene
          finePointer={finePointer}
          interactionRef={interactionRef}
          isVisible={isVisible}
          scrollResponseRef={scrollResponseRef}
        />
      ) : (
        <RuntimeCorePoster />
      )}
    </div>
  );
}
