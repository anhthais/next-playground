'use client';

import { useEffect, useRef } from 'react';

import styles from './hero-halo.module.css';
import { haloOffset } from './hero-halo-motion';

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
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      frame = 0;
      halo.style.transform = '';
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!visible || !finePointer.matches || reducedMotion.matches) {
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) {
        return;
      }
      frame = requestAnimationFrame(() => {
        frame = 0;
        const { x, y } = haloOffset(pointerX, pointerY, hero.getBoundingClientRect());
        halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        reset();
      }
    });
    observer.observe(hero);
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', reset);
    reducedMotion.addEventListener('change', reset);
    finePointer.addEventListener('change', reset);

    return () => {
      observer.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', reset);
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
    />
  );
}
