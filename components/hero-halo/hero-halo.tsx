'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';

import styles from './hero-halo.module.css';
import { bubbleOffset } from './hero-halo-motion';

const particleColumns = 18;
const particles = Array.from({ length: 144 }, (_, index) => {
  const column = index % particleColumns;
  const row = Math.floor(index / particleColumns);
  const direction = index % 5 === 0 ? -1 : 1;
  const jitterX = ((index * 17) % 13) / 13;
  const jitterY = ((index * 29) % 17) / 17;
  const wave = Math.sin(column * 0.42 + row * 0.8) * 4;

  return {
    left: `${((column + jitterX * 0.7) / particleColumns) * 100}%`,
    top: `${Math.max(0, Math.min(100, ((row + jitterY * 0.65) / 8) * 100 + wave))}%`,
    size: `${2.75 + ((index * 7) % 3)}px`,
    duration: `${25 + ((index * 11) % 23)}s`,
    delay: `-${(index * 13) % 48}s`,
    opacity: 0.24 + ((index * 31) % 6) * 0.07,
    flowX: `${direction * (100 + ((index * 19) % 40))}vw`,
    flowY: `${((index * 23) % 81) - 40}px`,
    color: index % 4 === 0 ? 'var(--signal)' : 'var(--accent)',
  };
});

export function HeroHalo() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = haloRef.current;
    const hero = halo?.parentElement;
    if (!halo || !hero) {
      return;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let responding = false;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const bubbles = halo.querySelectorAll<HTMLElement>('[data-halo-bubble]');

    const reset = () => {
      if (!responding && !frame) {
        return;
      }
      if (frame) {
        cancelAnimationFrame(frame);
      }
      frame = 0;
      responding = false;
      bubbles.forEach((bubble) => {
        bubble.style.setProperty('--push-x', '0px');
        bubble.style.setProperty('--push-y', '0px');
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!visible || !finePointer.matches || reducedMotion.matches) {
        return;
      }
      const heroBounds = hero.getBoundingClientRect();
      if (event.clientY < heroBounds.top - 96 || event.clientY > heroBounds.bottom + 96) {
        reset();
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) {
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = 0;
        responding = true;

        const offsets = Array.from(bubbles, (bubble) => {
          const bounds = bubble.getBoundingClientRect();
          const offset = bubbleOffset(
            pointerX,
            pointerY,
            bounds.left + bounds.width / 2,
            bounds.top + bounds.height / 2,
          );
          return { bubble, offset };
        });

        offsets.forEach(({ bubble, offset }) => {
          bubble.style.setProperty('--push-x', `${offset.x}px`);
          bubble.style.setProperty('--push-y', `${offset.y}px`);
        });
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        reset();
      }
    });
    observer.observe(hero);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    reducedMotion.addEventListener('change', reset);
    finePointer.addEventListener('change', reset);

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      reducedMotion.removeEventListener('change', reset);
      finePointer.removeEventListener('change', reset);
      reset();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={styles.halo}
      ref={haloRef}
    >
      {particles.map((particle, index) => (
        <span
          className={styles.particle}
          data-halo-bubble=""
          key={index}
          style={
            {
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
              '--particle-opacity': particle.opacity,
              '--particle-color': particle.color,
              '--flow-x': particle.flowX,
              '--flow-y': particle.flowY,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
