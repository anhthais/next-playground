'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import {
  clampRuntimeCoreRotation,
  runtimeCoreInteraction,
  runtimeCoreNodes,
  runtimeCoreRings,
  runtimeCoreRuntime,
  type RuntimeCoreInteractionState,
} from './runtime-core-config';

interface RuntimeCoreSceneProps {
  finePointer: boolean;
  interactionRef: RefObject<RuntimeCoreInteractionState | null>;
  isVisible: boolean;
  scrollResponseRef: RefObject<number | null>;
}

interface ThemeColors {
  accent: string;
  ink: string;
  line: string;
}

function readThemeColors(): ThemeColors {
  const style = getComputedStyle(document.documentElement);

  return {
    accent: style.getPropertyValue('--accent').trim() || '#4f5bff',
    ink: style.getPropertyValue('--ink').trim() || '#0b0d0e',
    line: style.getPropertyValue('--line-strong').trim() || '#b9bdb8',
  };
}

function useThemeColors() {
  const colors = useRef<ThemeColors>({
    accent: '#4f5bff',
    ink: '#0b0d0e',
    line: '#b9bdb8',
  });

  useEffect(() => {
    const updateColors = () => {
      colors.current = readThemeColors();
    };
    const observer = new MutationObserver(updateColors);

    updateColors();
    observer.observe(document.documentElement, {
      attributeFilter: ['data-palette', 'data-theme'],
      attributes: true,
    });

    return () => observer.disconnect();
  }, []);

  return colors;
}

function nodePosition(index: number) {
  const node = runtimeCoreNodes[index];
  const radius = runtimeCoreRings[node.ringIndex];

  return new THREE.Vector3(Math.cos(node.angle) * radius, node.elevation, Math.sin(node.angle) * radius);
}

function RuntimeCoreObject({ finePointer, interactionRef, isVisible, scrollResponseRef }: RuntimeCoreSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ringRefs = useRef<THREE.Mesh[]>([]);
  const ringMaterialRefs = useRef<THREE.MeshBasicMaterial[]>([]);
  const coreMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const nodeGroupRef = useRef<THREE.Group>(null);
  const nodeMaterialRefs = useRef<THREE.MeshStandardMaterial[]>([]);
  const pulseMaterialRefs = useRef<THREE.MeshBasicMaterial[]>([]);
  const lineMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const hoveredNodeRef = useRef<number | null>(null);
  const colors = useThemeColors();
  const runtime = runtimeCoreRuntime({ finePointer, reducedMotion: false });
  const accentColor = useMemo(() => new THREE.Color(), []);
  const inkColor = useMemo(() => new THREE.Color(), []);
  const lineColor = useMemo(() => new THREE.Color(), []);
  const connections = useMemo(() => {
    const positions = runtimeCoreNodes.flatMap((_, index) => {
      const point = nodePosition(index);

      return [0, 0, 0, point.x, point.y, point.z];
    });

    return new Float32Array(positions);
  }, []);

  useFrame((state, delta) => {
    if (!runtime.animate || !isVisible || rootRef.current === null) return;

    const elapsed = state.clock.getElapsedTime();
    const interaction = interactionRef.current;
    const scrollResponse = scrollResponseRef.current ?? 0;
    const pointerX = runtime.enableParallax ? state.pointer.x * 0.14 : 0;
    const pointerY = runtime.enableParallax ? state.pointer.y * 0.08 : 0;
    const targetX = clampRuntimeCoreRotation(0.18 + (interaction?.dragRotation.x ?? 0) + pointerY, 'x');
    const targetY = clampRuntimeCoreRotation((interaction?.dragRotation.y ?? 0) + pointerX, 'y');
    const entryProgress = Math.min(elapsed / 0.85, 1);
    const entryEase = 1 - Math.pow(1 - entryProgress, 3);

    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      targetY,
      runtimeCoreInteraction.rotationDamping,
      delta,
    );
    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      targetX,
      runtimeCoreInteraction.rotationDamping,
      delta,
    );
    rootRef.current.position.y = Math.sin(elapsed * 0.75) * 0.08 - scrollResponse * 0.26;
    rootRef.current.position.z = -scrollResponse * 0.5;
    rootRef.current.scale.setScalar(
      THREE.MathUtils.damp(rootRef.current.scale.x, entryEase * (1 - scrollResponse * 0.12), 7, delta),
    );

    ringRefs.current.forEach((ring, index) => {
      const direction = index % 2 === 0 ? 1 : -1;

      ring.rotation.z = elapsed * 0.1 * direction + index * 0.6;
      ring.rotation.x = index === 0 ? 0.72 : index === 1 ? 1.55 : 2.2;
    });

    accentColor.set(colors.current.accent);
    inkColor.set(colors.current.ink);
    lineColor.set(colors.current.line);
    coreMaterialRef.current?.color.lerp(inkColor, 0.08);
    coreMaterialRef.current?.emissive.lerp(accentColor, 0.08);

    if (coreMaterialRef.current !== null) {
      coreMaterialRef.current.emissiveIntensity = 0.13 + Math.sin(elapsed * 1.1) * 0.05;
    }

    if (lineMaterialRef.current !== null) {
      lineMaterialRef.current.color.lerp(lineColor, 0.08);
      lineMaterialRef.current.opacity = hoveredNodeRef.current === null ? 0.28 : 0.48;
    }

    ringMaterialRefs.current.forEach((material) => material.color.lerp(accentColor, 0.08));

    nodeMaterialRefs.current.forEach((material, index) => {
      const isHovered = hoveredNodeRef.current === index;
      const pulse = isHovered ? 1.4 + Math.sin(elapsed * 5) * 0.25 : 0.8;

      material.color.lerp(accentColor, 0.08);
      material.emissive.lerp(accentColor, 0.08);
      material.emissiveIntensity = pulse;

      const node = nodeGroupRef.current?.children[index];
      if (node !== undefined) {
        const targetScale = isHovered ? runtimeCoreInteraction.hoverScale : 1;

        node.scale.setScalar(THREE.MathUtils.damp(node.scale.x, targetScale, 8, delta));
      }
    });

    pulseMaterialRefs.current.forEach((material, index) => {
      const isHovered = hoveredNodeRef.current === index;

      material.color.lerp(accentColor, 0.08);
      material.opacity = isHovered ? 0.22 + Math.sin(elapsed * 5) * 0.08 : 0.08;
    });
  });

  return (
    <group ref={rootRef} rotation={[0.18, 0, -0.12]}>
      <ambientLight intensity={1.25} />
      <directionalLight intensity={2.4} position={[3, 4, 4]} />
      <mesh>
        <icosahedronGeometry args={[0.96, 1]} />
        <meshStandardMaterial
          emissive="#4f5bff"
          emissiveIntensity={0.12}
          flatShading
          metalness={0.45}
          roughness={0.42}
          ref={coreMaterialRef}
        />
      </mesh>

      {runtimeCoreRings.map((radius, index) => (
        <mesh
          key={radius}
          ref={(element) => {
            if (element !== null) ringRefs.current[index] = element;
          }}
          rotation={[index === 0 ? 0.72 : index === 1 ? 1.55 : 2.2, 0, index * 0.6]}
        >
          <torusGeometry args={[radius, 0.018, 10, 96]} />
          <meshBasicMaterial
            color="#4f5bff"
            opacity={0.72}
            ref={(element) => {
              if (element !== null) ringMaterialRefs.current[index] = element;
            }}
            transparent
          />
        </mesh>
      ))}

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute args={[connections, 3]} attach="attributes-position" count={connections.length / 3} />
        </bufferGeometry>
        <lineBasicMaterial opacity={0.28} ref={lineMaterialRef} transparent />
      </lineSegments>

      <group ref={nodeGroupRef}>
        {runtimeCoreNodes.map((_, index) => {
          const position = nodePosition(index);

          return (
            <group
              key={index}
              onPointerEnter={(event) => {
                if (!runtime.enableHover) return;

                event.stopPropagation();
                hoveredNodeRef.current = index;
              }}
              onPointerLeave={() => {
                if (hoveredNodeRef.current === index) hoveredNodeRef.current = null;
              }}
              position={position}
            >
              <mesh>
                <sphereGeometry args={[0.105, 18, 18]} />
                <meshStandardMaterial
                  color="#4f5bff"
                  emissive="#4f5bff"
                  emissiveIntensity={0.8}
                  ref={(element) => {
                    if (element !== null) nodeMaterialRefs.current[index] = element;
                  }}
                  roughness={0.3}
                />
              </mesh>
              <mesh scale={1.7}>
                <sphereGeometry args={[0.105, 14, 14]} />
                <meshBasicMaterial
                  color="#4f5bff"
                  opacity={0.08}
                  ref={(element) => {
                    if (element !== null) pulseMaterialRefs.current[index] = element;
                  }}
                  transparent
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export function RuntimeCoreScene({ finePointer, interactionRef, isVisible, scrollResponseRef }: RuntimeCoreSceneProps) {
  const runtime = runtimeCoreRuntime({ finePointer, reducedMotion: false });

  return (
    <Canvas
      camera={{ fov: 38, position: [0, 0, 8.25] }}
      dpr={[1, runtime.maxDevicePixelRatio]}
      frameloop={isVisible ? 'always' : 'demand'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    >
      <RuntimeCoreObject
        finePointer={finePointer}
        interactionRef={interactionRef}
        isVisible={isVisible}
        scrollResponseRef={scrollResponseRef}
      />
    </Canvas>
  );
}
