import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SectionHeadingProps {
  eyebrow: string;
  titlePrefix: string;
  titleEmphasis: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  titlePrefix,
  titleEmphasis,
  subtitle,
}) => {
  const reducedMotion = useReducedMotion();

  const initial = reducedMotion ? false : { opacity: 0, y: 28 };
  const inView = { opacity: 1, y: 0 };

  return (
    <>
      <motion.span
        className="eye"
        initial={initial}
        whileInView={inView}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        className="h2"
        initial={initial}
        whileInView={inView}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, delay: 0.06, ease: [0.2, 0.9, 0.2, 1] }}
      >
        {titlePrefix} <em>{titleEmphasis}</em>
      </motion.h2>
      {subtitle && (
        <motion.p
          className="sub"
          initial={initial}
          whileInView={inView}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.2, 0.9, 0.2, 1] }}
        >
          {subtitle}
        </motion.p>
      )}
    </>
  );
};
