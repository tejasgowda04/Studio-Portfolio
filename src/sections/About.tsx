import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { WHY_STUDIO } from '../data/studio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const LEDE_TEXT =
  'Most growing businesses in India still have no website, or one that quietly loses customers. We fix that with sites that look premium and work hard: fast, mobile-first, with lead capture, payments and dashboards built in.';

const LEDE_WORDS = LEDE_TEXT.split(' ');

export const About: React.FC = () => {
  const ledeRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();
  const [litCount, setLitCount] = useState(() => (reducedMotion ? LEDE_WORDS.length : 0));

  useEffect(() => {
    if (reducedMotion) {
      setLitCount(LEDE_WORDS.length);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ledeRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const k = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight * 0.85 - rect.top) / (rect.height + window.innerHeight * 0.4)
        )
      );
      setLitCount(Math.ceil(k * LEDE_WORDS.length));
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
    <section id="about">
      <div className="w">
        <motion.span
          className="eye"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
        >
          Why this studio
        </motion.span>

        <p className="lede" ref={ledeRef}>
          {LEDE_WORDS.map((word, idx) => (
            <span key={idx} className={idx < litCount ? 'on' : ''}>
              {word}{' '}
            </span>
          ))}
        </p>

        <div className="grid why">
          {WHY_STUDIO.map((item, idx) => (
            <motion.div
              key={item.title}
              className="card"
              initial={reducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.2, 0.9, 0.2, 1],
              }}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
