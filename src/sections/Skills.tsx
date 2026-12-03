import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CORE_SKILLS, EDUCATION, STACK_LAYERS } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { TechIcon, TechIconSprite } from '../components/TechIconSprite';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Skills: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [railPct, setRailPct] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setRailPct(100);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = mapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.height) return;
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - rect.top) / rect.height));
      setRailPct(Number((p * 100).toFixed(1)));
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
    <section id="skills">
      <TechIconSprite />
      <div className="w">
        <SectionHeading
          eyebrow="Skills"
          titlePrefix="Tools I"
          titleEmphasis="work with"
        />

        <div className="sm">
          <p className="sml">Core languages &amp; key software</p>
          <div className="ctg">
            {CORE_SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.name}
                className="ct"
                style={
                  {
                    '--c': skill.color,
                    '--t': skill.textColor,
                  } as React.CSSProperties
                }
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.06,
                  ease: [0.2, 0.9, 0.2, 1],
                }}
              >
                <i>
                  <TechIcon id={skill.iconId} />
                </i>
                <b>{skill.name}</b>
                <span>{skill.subtitle}</span>
              </motion.div>
            ))}
          </div>

          <p className="sml" style={{ marginTop: 34 }}>
            The full stack, layer by layer
          </p>

          <div className="smw" ref={mapRef}>
            <div className="rail" aria-hidden="true">
              <i style={{ '--p': `${railPct}%` } as React.CSSProperties} />
              <b />
              <b style={{ animationDelay: '-1.6s' }} />
            </div>

            {STACK_LAYERS.map((layer) => (
              <div key={layer.number} className="slw">
                <motion.div
                  className="card sl in"
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
                >
                  <div className="lh">
                    <span className="lnum">{layer.number}</span>
                    <div>
                      <h3>{layer.title}</h3>
                      <p>{layer.subtitle}</p>
                    </div>
                  </div>
                  <div className="tks">
                    {layer.tokens.map((tok) => (
                      <span
                        key={tok.label}
                        className="tok"
                        style={
                          {
                            '--c': tok.color,
                            '--t': tok.textColor,
                          } as React.CSSProperties
                        }
                      >
                        <i>
                          <TechIcon id={tok.iconId} />
                        </i>
                        {tok.label}
                      </span>
                    ))}
                  </div>
                </motion.div>
                <span className="nd" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        <p className="cl pk">Education</p>
        <div className="edu">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              className="er"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.2, 0.9, 0.2, 1],
              }}
            >
              <em>{edu.year}</em>
              <div>
                <b>{edu.degree}</b>
                <span>{edu.institution}</span>
                <small>{edu.grade}</small>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="pkl">Languages: English, Kannada, Hindi</p>
      </div>
    </section>
  );
};
