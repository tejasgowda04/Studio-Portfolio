import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ENGINEERING_HIGHLIGHTS, EXPERIENCES } from '../data/experience';
import { SectionHeading } from '../components/SectionHeading';
import { TechBadge } from '../components/TechBadge';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Experience: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="exp">
      <div className="w">
        <SectionHeading
          eyebrow="Experience"
          titlePrefix="Where I’ve"
          titleEmphasis="built things"
        />

        <div className="tl2">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.role}
              className="ti2"
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.2, 0.9, 0.2, 1],
              }}
            >
              <i className="dot2" aria-hidden="true" />
              <small>{exp.period}</small>
              <h3>{exp.role}</h3>
              <em>{exp.company}</em>
              <ul>
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="cl pk">Engineering highlights</p>

        <div className="acc">
          {ENGINEERING_HIGHLIGHTS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.number} className={`ar ${isOpen ? 'open' : ''}`}>
                <button
                  className="ah"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                >
                  <small>{item.number}</small>
                  <h3>{item.title}</h3>
                  <i aria-hidden="true" />
                </button>
                <div className="ab">
                  <div>
                    <div className="chips">
                      {item.chips.map((chip) => (
                        <TechBadge key={chip} label={chip} />
                      ))}
                    </div>
                    <ul>
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
