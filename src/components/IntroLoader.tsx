import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ViewMode } from '../types';

interface IntroLoaderProps {
  mode: ViewMode;
  onComplete: () => void;
}

const STAGES = [
  'Sketching the layout',
  'Tuning the typography',
  'Warming up the palette',
  'Polishing the details',
  'Ready',
];

const QUOTES = [
  '“Crafting fast, warm and intentional websites…”',
  '“Clean code, considered design, careful detail…”',
  '“Built to launch, built to last…”',
];

export const IntroLoader: React.FC<IntroLoaderProps> = ({ mode, onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 1350;
    const start = performance.now();
    let rafId = 0;
    let doneTimeout = 0;

    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - k, 2.2);
      setProgress(eased);
      if (k < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        doneTimeout = window.setTimeout(dismiss, 240);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const quoteTimer = window.setInterval(() => {
      setQuoteIdx((q) => (q + 1) % QUOTES.length);
    }, 900);

    const hardFallback = window.setTimeout(dismiss, 3200);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (doneTimeout) window.clearTimeout(doneTimeout);
      window.clearInterval(quoteTimer);
      window.clearTimeout(hardFallback);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dismiss, reducedMotion, onComplete]);

  const pct = Math.round(progress * 100);
  const stageLabel = STAGES[pct >= 100 ? 4 : Math.min(3, Math.floor(progress * 4))];
  const strokeDashoffset = 440 * (1 - progress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="ld"
          aria-hidden="true"
          onClick={dismiss}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <motion.div
            className="lx-top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span>
              <Sparkles size={16} strokeWidth={1.6} aria-hidden="true" />
              Tejas G Studio
            </span>
            <span>Mandya, Karnataka</span>
          </motion.div>

          <div className="lx-c">
            <motion.div
              className="lx-ring"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <svg viewBox="0 0 150 150">
                <circle className="t" cx="75" cy="75" r="70" />
                <circle
                  className="f"
                  cx="75"
                  cy="75"
                  r="70"
                  style={{ strokeDashoffset }}
                />
              </svg>
              <i style={{ backgroundImage: `url(${logoImg})` }} />
            </motion.div>

            <motion.h2
              className="lx-n"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              Tejas G
            </motion.h2>

            <motion.p
              className="lx-t"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              {mode === 'portfolio' ? 'Full Stack Developer' : 'Web Design & Development'}
            </motion.p>

            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIdx}
                className="lx-q"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {QUOTES[quoteIdx]}
              </motion.p>
            </AnimatePresence>

            <div className="lx-bar">
              <b style={{ width: `${pct}%` }} />
            </div>

            <div className="lx-m">
              <span>{stageLabel}</span>
              <span>{pct}%</span>
            </div>
          </div>

          <motion.p
            className="lx-e"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            Tap anywhere to enter <span>→</span>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
