import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studio';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Process: React.FC = () => {
  const procRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setLineProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = procRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.height) return;
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.7 - rect.top) / rect.height));
      setLineProgress(p);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  return (
    <section id="process">
      <div className="w">
        <SectionHeading
          eyebrow="How it works"
          titlePrefix="From idea to"
          titleEmphasis="live"
          subtitle="A clear four-step path, so you always know what happens next."
        />

        <div className="proc" ref={procRef}>
          <svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#D4A15B" />
                <stop offset=".6" stopColor="#A5622B" />
                <stop offset="1" stopColor="#6E3B1C" />
              </linearGradient>
            </defs>
            <path d="M20 0C4 18 36 30 20 50S4 82 20 100" stroke="rgba(27,21,17,.12)" />
            <path
              d="M20 0C4 18 36 30 20 50S4 82 20 100"
              stroke="url(#pg)"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - lineProgress}
            />
          </svg>

          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              className="card step in"
              initial={reducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.2, 0.9, 0.2, 1],
              }}
            >
              <b>{step.number}</b>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
