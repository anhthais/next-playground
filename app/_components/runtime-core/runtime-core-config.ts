export interface RuntimeCoreNode {
  readonly angle: number;
  readonly elevation: number;
  readonly ringIndex: number;
}

export interface RuntimeCoreRuntimeOptions {
  readonly finePointer: boolean;
  readonly reducedMotion: boolean;
}

export interface RuntimeCoreRuntime {
  readonly animate: boolean;
  readonly enableHover: boolean;
  readonly enableParallax: boolean;
  readonly maxDevicePixelRatio: number;
}

export interface RuntimeCoreInteractionState {
  dragRotation: {
    x: number;
    y: number;
  };
  isDragging: boolean;
}

export const runtimeCoreInteraction = {
  dragSensitivity: 0.008,
  hoverScale: 1.12,
  maxRotation: {
    x: 0.42,
    y: 0.42,
  },
  rotationDamping: 5,
} as const;

export const runtimeCoreRings = [1.55, 1.95, 2.35] as const;

export const runtimeCoreNodes = [
  { angle: 0.18, elevation: 0.32, ringIndex: 0 },
  { angle: 1.08, elevation: -0.2, ringIndex: 0 },
  { angle: 2.02, elevation: 0.14, ringIndex: 0 },
  { angle: 2.76, elevation: -0.34, ringIndex: 1 },
  { angle: 3.58, elevation: 0.26, ringIndex: 1 },
  { angle: 4.42, elevation: -0.08, ringIndex: 1 },
  { angle: 5.18, elevation: 0.38, ringIndex: 2 },
  { angle: 5.82, elevation: -0.3, ringIndex: 2 },
] as const satisfies readonly RuntimeCoreNode[];

export function runtimeCoreRuntime({ finePointer, reducedMotion }: RuntimeCoreRuntimeOptions): RuntimeCoreRuntime {
  return {
    animate: !reducedMotion,
    enableHover: !reducedMotion && finePointer,
    enableParallax: !reducedMotion && finePointer,
    maxDevicePixelRatio: 1.5,
  };
}

export function clampRuntimeCoreRotation(value: number, axis: 'x' | 'y') {
  const limit = runtimeCoreInteraction.maxRotation[axis];

  return Math.min(Math.max(value, -limit), limit);
}
