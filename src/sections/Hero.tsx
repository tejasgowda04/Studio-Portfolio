import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HeroScene3D } from '../components/HeroScene3D';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { CONTACT_INFO, MARQUEE_ITEMS } from '../data/studio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import type { ViewMode } from '../types';

interface HeroProps {
  mode: ViewMode;
  ready: boolean;
}

const STUDIO_WORDS = [
  { text: 'Websites', em: false },
  { text: '&', em: false },
  { text: 'software', em: false },
  { text: 'for', em: false },
  { text: 'businesses', em: false },
  { text: 'that', em: false },
  { text: 'don’t', em: true },
  { text: 'have', em: true },
  { text: 'one', em: true },
  { text: 'yet.', em: true },
];

const PORTFOLIO_WORDS = [
  { text: 'I', em: false },
  { text: 'build', em: false },
  { text: 'web', em: false },
  { text: 'apps', em: false },
  { text: 'end', em: false },
  { text: 'to', em: false },
  { text: 'end,', em: false },
  { text: 'from', em: true },
  { text: 'first', em: true },
  { text: 'call', em: true },
  { text: 'to', em: true },
  { text: 'launch.', em: true },
];

function useMagneticButton(enabled: boolean) {
  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.28;
    e.currentTarget.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };
  const onMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = '';
  };
  return { onMouseMove, onMouseLeave };
}

export const Hero: React.FC<HeroProps> = ({ mode, ready }) => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { isFinePointer, isLowPower } = useDeviceCapability();
  const mag = useMagneticButton(isFinePointer && !reducedMotion && !isLowPower);

  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 800], [0, -72]);

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  if (mode === 'portfolio') {
    return (
      <section className="hero hero-bg" id="pfh" ref={heroRef}>
        <div className="w hg">
          <div>
            <motion.span
              className="eye"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, ease: [0.2, 0.9, 0.2, 1] }}
            >
              Portfolio · Full stack developer
            </motion.span>

            <h1 aria-label="I build web apps end to end, from first call to launch.">
              {PORTFOLIO_WORDS.map((word, idx) => {
                const inner = (
                  <span className="wd" key={`${word.text}-${idx}`}>
                    <motion.span
                      initial={reducedMotion ? false : { y: '112%' }}
                      animate={ready ? { y: '0%' } : undefined}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.055,
                        ease: [0.2, 0.9, 0.2, 1],
                      }}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                );
                return (
                  <React.Fragment key={`${word.text}-${idx}`}>
                    {word.em ? <em>{inner}</em> : inner}{' '}
                  </React.Fragment>
                );
              })}
            </h1>

            <motion.p
              className="lead"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.2, 0.9, 0.2, 1] }}
            >
              Full stack developer from Mandya, Karnataka. BCA graduate (2026, CGPA 8.19) with 20+
              client projects delivered and a Python Full Stack internship. I work across React,
              Django and Node, and handle requirements, build, deployment and handover myself.
            </motion.p>

            <motion.div
              className="cta"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.42, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <a className="btn p" href={CONTACT_INFO.resumeUrl} download {...mag}>
                Download résumé <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a className="btn" href="#contact" {...mag}>
                Get in touch
              </a>
            </motion.div>
          </div>

          <motion.div
            className="pf-portrait"
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.2, 0.9, 0.2, 1] }}
          >
            <div className="pf-portrait-frame">
              <img
                src="/tejas-profile.webp"
                alt="Tejas G — Full Stack Developer"
                width={420}
                height={336}
                loading="eager"
              />
              <div className="pf-portrait-cap">
                <b>Tejas G</b>
                <span>Mandya, Karnataka · BCA ’26</span>
              </div>
            </div>
          </motion.div>

          <div className="stats">
            <motion.div
              className="card"
              onPointerMove={handleCardMove}
              initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <b>20+</b>
              <span>Clients served</span>
            </motion.div>
            <motion.div
              className="card"
              onPointerMove={handleCardMove}
              initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <b>8.19</b>
              <span>BCA CGPA</span>
            </motion.div>
            <motion.div
              className="card"
              onPointerMove={handleCardMove}
              initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <b>6</b>
              <span>Certifications</span>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="hero hero-bg" ref={heroRef}>
        <div className="w hg">
          <div>
            <motion.div
              className="hero-top-row"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.65, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <span className="eye">Web design &amp; development studio · India</span>
              <span className="hero-founder">
                <img
                  src="/tejas-profile.webp"
                  alt="Tejas G"
                  width={28}
                  height={28}
                />
                <span>Tejas G</span>
              </span>
            </motion.div>

            <h1 aria-label="Websites and software for businesses that don’t have one yet.">
              {STUDIO_WORDS.map((word, idx) => {
                const inner = (
                  <span className="wd" key={`${word.text}-${idx}`}>
                    <motion.span
                      initial={reducedMotion ? false : { y: '112%' }}
                      animate={ready ? { y: '0%' } : undefined}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.06,
                        ease: [0.2, 0.9, 0.2, 1],
                      }}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                );
                return (
                  <React.Fragment key={`${word.text}-${idx}`}>
                    {word.em ? <em>{inner}</em> : inner}{' '}
                  </React.Fragment>
                );
              })}
            </h1>

            <motion.p
              className="lead"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.32, ease: [0.2, 0.9, 0.2, 1] }}
            >
              I design and build beautiful, fast websites and full stack web apps for companies
              that are still missing a proper online presence, from brand and UI to launch.
            </motion.p>

            <motion.div
              className="cta"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.44, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <a className="btn p" href="#contact" {...mag}>
                Start a project <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="btn" href="#work" {...mag}>
                See our work
              </a>
            </motion.div>
          </div>

          <motion.div
            style={reducedMotion || isLowPower ? undefined : { y: orbY }}
          >
            <HeroScene3D ready={ready} />
          </motion.div>

          <div className="stats">
            <motion.div
              className="card"
              onPointerMove={handleCardMove}
              initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <AnimatedCounter target={20} suffix="+" />
              <span>Clients served</span>
            </motion.div>

            <motion.div
              className="card"
              onPointerMove={handleCardMove}
              initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <AnimatedCounter target={2025} />
              <span>Studio since</span>
            </motion.div>

            <motion.div
              className="card"
              onPointerMove={handleCardMove}
              initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <AnimatedCounter target={4} />
              <span>Steps, idea to live</span>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mq" aria-hidden="true">
        <div className="mq-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
};
