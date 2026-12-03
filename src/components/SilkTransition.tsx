import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import type { ViewMode } from '../types';

interface SilkTransitionProps {
  active: boolean;
  targetMode: ViewMode;
}

const FORWARD_DARK = [
  'M 108,0 C 114,26 104,64 110,100 L 125,100 L 125,0 Z',
  'M 52,0 C 20,28 76,66 36,100 L 125,100 L 125,0 Z',
  'M 12,0 C 40,34 -2,68 18,100 L 125,100 L 125,0 Z',
  'M -12,0 C -16,35 -8,70 -12,100 L 116,100 C 120,66 112,32 116,0 Z',
];

const FORWARD_DARK_EXIT = [
  'M -12,0 C -16,35 -8,70 -12,100 L 116,100 C 120,66 112,32 116,0 Z',
  'M -12,0 L -12,100 L 58,100 C 86,62 32,30 68,0 Z',
  'M -12,0 L -12,100 L 18,100 C 42,68 4,34 26,0 Z',
  'M -12,0 L -12,100 L -6,100 C 4,62 -10,28 -4,0 Z',
];

const FORWARD_COPPER = [
  'M 112,0 C 118,30 108,68 114,100 L 125,100 L 125,0 Z',
  'M 62,0 C 32,34 82,70 48,100 L 125,100 L 125,0 Z',
  'M 20,0 C 46,30 6,66 26,100 L 125,100 L 125,0 Z',
  'M -12,0 C -16,35 -8,70 -12,100 L 116,100 C 120,66 112,32 116,0 Z',
];

const FORWARD_COPPER_EXIT = [
  'M -12,0 C -16,35 -8,70 -12,100 L 116,100 C 120,66 112,32 116,0 Z',
  'M -12,0 L -12,100 L 50,100 C 78,66 24,32 58,0 Z',
  'M -12,0 L -12,100 L 12,100 C 34,64 -2,30 18,0 Z',
  'M -12,0 L -12,100 L -8,100 C 2,64 -10,30 -6,0 Z',
];

const FORWARD_IVORY = [
  'M 116,0 C 122,28 112,66 118,100 L 125,100 L 125,0 Z',
  'M 70,0 C 42,32 88,68 58,100 L 125,100 L 125,0 Z',
  'M 26,0 C 52,36 12,70 32,100 L 125,100 L 125,0 Z',
  'M -12,0 C -16,35 -8,70 -12,100 L 116,100 C 120,66 112,32 116,0 Z',
];

const FORWARD_IVORY_EXIT = [
  'M -12,0 C -16,35 -8,70 -12,100 L 116,100 C 120,66 112,32 116,0 Z',
  'M -12,0 L -12,100 L 42,100 C 70,68 18,34 48,0 Z',
  'M -12,0 L -12,100 L 6,100 C 26,64 -6,30 10,0 Z',
  'M -12,0 L -12,100 L -10,100 C -2,64 -12,30 -8,0 Z',
];

const REVERSE_DARK = [
  'M -25,0 L -25,100 L -10,100 C -4,64 -14,26 -8,0 Z',
  'M -25,0 L -25,100 L 64,100 C 24,66 80,28 48,0 Z',
  'M -25,0 L -25,100 L 82,100 C 102,68 60,34 88,0 Z',
  'M -16,0 C -12,32 -20,66 -16,100 L 112,100 C 108,70 116,35 112,0 Z',
];

const REVERSE_DARK_EXIT = [
  'M -16,0 C -12,32 -20,66 -16,100 L 112,100 C 108,70 116,35 112,0 Z',
  'M 32,0 C 68,30 14,62 42,100 L 112,100 L 112,0 Z',
  'M 74,0 C 96,34 58,68 82,100 L 112,100 L 112,0 Z',
  'M 104,0 C 110,28 96,62 106,100 L 112,100 L 112,0 Z',
];

const REVERSE_COPPER = [
  'M -25,0 L -25,100 L -14,100 C -8,68 -18,30 -12,0 Z',
  'M -25,0 L -25,100 L 52,100 C 18,70 68,34 38,0 Z',
  'M -25,0 L -25,100 L 74,100 C 94,66 54,30 80,0 Z',
  'M -16,0 C -12,32 -20,66 -16,100 L 112,100 C 108,70 116,35 112,0 Z',
];

const REVERSE_COPPER_EXIT = [
  'M -16,0 C -12,32 -20,66 -16,100 L 112,100 C 108,70 116,35 112,0 Z',
  'M 42,0 C 76,32 22,66 50,100 L 112,100 L 112,0 Z',
  'M 82,0 C 102,30 66,64 88,100 L 112,100 L 112,0 Z',
  'M 106,0 C 110,30 98,64 108,100 L 112,100 L 112,0 Z',
];

const REVERSE_IVORY = [
  'M -25,0 L -25,100 L -18,100 C -12,66 -22,28 -16,0 Z',
  'M -25,0 L -25,100 L 42,100 C 12,68 58,32 30,0 Z',
  'M -25,0 L -25,100 L 68,100 C 88,70 48,36 74,0 Z',
  'M -16,0 C -12,32 -20,66 -16,100 L 112,100 C 108,70 116,35 112,0 Z',
];

const REVERSE_IVORY_EXIT = [
  'M -16,0 C -12,32 -20,66 -16,100 L 112,100 C 108,70 116,35 112,0 Z',
  'M 52,0 C 82,34 30,68 58,100 L 112,100 L 112,0 Z',
  'M 90,0 C 106,30 74,64 94,100 L 112,100 L 112,0 Z',
  'M 108,0 C 112,30 102,64 110,100 L 112,100 L 112,0 Z',
];

export const SilkTransition: React.FC<SilkTransitionProps> = ({
  active,
  targetMode,
}) => {
  const reducedMotion = useReducedMotion();
  const { isLowPower } = useDeviceCapability();
  const forward = targetMode === 'portfolio';

  const darkIn = forward ? FORWARD_DARK : REVERSE_DARK;
  const darkOut = forward ? FORWARD_DARK_EXIT : REVERSE_DARK_EXIT;
  const copperIn = forward ? FORWARD_COPPER : REVERSE_COPPER;
  const copperOut = forward ? FORWARD_COPPER_EXIT : REVERSE_COPPER_EXIT;
  const ivoryIn = forward ? FORWARD_IVORY : REVERSE_IVORY;
  const ivoryOut = forward ? FORWARD_IVORY_EXIT : REVERSE_IVORY_EXIT;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="silk-overlay"
          aria-hidden="true"
          initial={{ opacity: reducedMotion ? 0 : 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: reducedMotion ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0.16 : 0.01 }}
        >
          {reducedMotion ? (
            <motion.div
              className="silk-reduced"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.92 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
          ) : (
            <div className="silk-stage-full">
              <svg
                className="silk-svg-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  {!isLowPower && (
                    <filter id="silk-organic-ripple" x="-10%" y="-10%" width="120%" height="120%">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.014 0.038"
                        numOctaves={2}
                        seed={7}
                        result="noise"
                      />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale={4.5}
                        xChannelSelector="R"
                        yChannelSelector="G"
                      />
                    </filter>
                  )}
                  <linearGradient id="silk-copper-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#D4A15B" />
                    <stop offset="48%" stopColor="#A5622B" />
                    <stop offset="100%" stopColor="#6E3B1C" />
                  </linearGradient>
                  <linearGradient id="silk-ivory-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FCF9F3" />
                    <stop offset="55%" stopColor="#F7F2EA" />
                    <stop offset="100%" stopColor="#EADBC6" />
                  </linearGradient>
                </defs>

                <g filter={!isLowPower ? 'url(#silk-organic-ripple)' : undefined}>
                  <motion.path
                    fill="#140E09"
                    initial={{ d: darkIn[0] }}
                    animate={{ d: darkIn }}
                    exit={{ d: darkOut }}
                    transition={{
                      duration: 0.54,
                      times: [0, 0.34, 0.7, 1],
                      ease: [0.65, 0, 0.35, 1],
                    }}
                  />
                  <motion.path
                    fill="url(#silk-copper-grad)"
                    initial={{ d: copperIn[0] }}
                    animate={{ d: copperIn }}
                    exit={{ d: copperOut }}
                    transition={{
                      duration: 0.56,
                      times: [0, 0.36, 0.72, 1],
                      ease: [0.65, 0, 0.35, 1],
                    }}
                  />
                  <motion.path
                    fill="url(#silk-ivory-grad)"
                    initial={{ d: ivoryIn[0] }}
                    animate={{ d: ivoryIn }}
                    exit={{ d: ivoryOut }}
                    transition={{
                      duration: 0.58,
                      times: [0, 0.38, 0.74, 1],
                      ease: [0.65, 0, 0.35, 1],
                    }}
                  />
                </g>
              </svg>

              <motion.div
                className="silk-crest"
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.3, delay: 0.16 }}
              >
                <small>Tejas G Studio</small>
                <span>{targetMode === 'portfolio' ? 'Portfolio' : 'Studio'}</span>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
