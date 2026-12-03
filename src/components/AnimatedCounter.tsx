import React, { useEffect, useRef, useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { isIntersecting } = useIntersectionObserver(ref, { threshold: 0.2, once: true });
  const [display, setDisplay] = useState<string>(() =>
    reducedMotion ? `${target}${suffix}` : '0'
  );

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(`${target}${suffix}`);
      return;
    }
    if (!isIntersecting) return;

    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      const val = Math.round(target * (1 - Math.pow(1 - k, 3)));
      setDisplay(`${val}${suffix}`);
      if (k < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isIntersecting, reducedMotion, suffix, target]);

  return <b ref={ref}>{display}</b>;
};
