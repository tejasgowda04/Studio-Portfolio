import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import type { ViewMode } from '../types';

interface SilkTransitionProps {
  active: boolean;
  targetMode: ViewMode;
}

export const SilkTransition: React.FC<SilkTransitionProps> = ({
  active,
  targetMode,
}) => {
  const reducedMotion = useReducedMotion();
  const { isLowPower } = useDeviceCapability();
  const forward = targetMode === 'portfolio';

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="silk-overlay"
          aria-hidden="true"
          initial={{ opacity: reducedMotion ? 0 : 1 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: reducedMotion ? 0.16 : 0.01 }}
        >
          {!reducedMotion && !isLowPower && (
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <defs>
                <filter id="silk-ripple">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.012 0.032"
                    numOctaves={2}
                    seed={4}
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale={24}
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
              </defs>
            </svg>
          )}

          {reducedMotion ? (
            <motion.div
              className="silk-reduced"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.92 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
          ) : (
            <motion.div
              className="silk-stage"
              style={
                !isLowPower ? { filter: 'url(#silk-ripple)' } : undefined
              }
              initial={{
                x: forward ? '110%' : '-110%',
                skewX: forward ? -6 : 6,
              }}
              animate={{
                x: '0%',
                skewX: 0,
                transition: {
                  duration: 0.46,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
              exit={{
                x: forward ? '-110%' : '110%',
                skewX: forward ? 5 : -5,
                transition: {
                  duration: 0.52,
                  ease: [0.76, 0, 0.24, 1],
                },
              }}
            >
              {/* Organic curved silk wave layers */}
              <svg
                className="silk-svg"
                viewBox="0 0 120 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="silk-copper" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#D4A15B" />
                    <stop offset="50%" stopColor="#A5622B" />
                    <stop offset="100%" stopColor="#6E3B1C" />
                  </linearGradient>
                  <linearGradient id="silk-ivory" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FAF6EE" />
                    <stop offset="60%" stopColor="#F7F2EA" />
                    <stop offset="100%" stopColor="#EFE4D2" />
                  </linearGradient>
                </defs>

                {/* Dark ink under-fold */}
                <path
                  d="M-8,0 C2,26 -6,68 4,100 L124,100 C114,66 122,28 112,0 Z"
                  fill="#140E09"
                />
                {/* Copper-gold silk ribbon edge */}
                <path
                  d="M-4,0 C6,28 -3,65 7,100 L120,100 C111,64 118,30 108,0 Z"
                  fill="url(#silk-copper)"
                />
                {/* Warm ivory main silk drape */}
                <path
                  d="M1,0 C11,30 2,66 12,100 L115,100 C106,66 113,32 103,0 Z"
                  fill="url(#silk-ivory)"
                />
              </svg>

              <motion.div
                className="silk-crest"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, delay: 0.12 }}
              >
                <small>Tejas G Studio</small>
                <span>{targetMode === 'portfolio' ? 'Portfolio' : 'Studio'}</span>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
