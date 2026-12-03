import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Terminal } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { CONTACT_INFO } from '../data/studio';
import { TechBadge } from '../components/TechBadge';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import type { ProjectItem } from '../types';

interface PortfolioHeroProps {
  ready: boolean;
  onSelectProject?: (project: ProjectItem) => void;
}

const HEADLINE_WORDS = [
  { text: 'Turning', em: false },
  { text: 'Ideas', em: false },
  { text: 'Into', em: false },
  { text: 'Digital', em: true },
  { text: 'Experiences.', em: true },
];

export const PortfolioHero: React.FC<PortfolioHeroProps> = ({
  ready,
  onSelectProject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { isFinePointer, isLowPower } = useDeviceCapability();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const featuredProject =
    PROJECTS.find((p) => p.id === 'lockin-trading-journal') ?? PROJECTS[5];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isLowPower || !isFinePointer) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 4.5).toFixed(2)),
      ry: Number((x * 6).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section className="hero hero-bg pf-hero" id="pfh">
      <div className="w pf-grid">
        {/* Intro copy */}
        <div className="pf-intro">
          <motion.span
            className="eye"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
          >
            Selected work / Digital portfolio
          </motion.span>

          <h1 aria-label="Turning Ideas Into Digital Experiences.">
            {HEADLINE_WORDS.map((word, idx) => {
              const inner = (
                <span className="wd" key={`${word.text}-${idx}`}>
                  <motion.span
                    initial={reducedMotion ? false : { y: '112%' }}
                    animate={ready ? { y: '0%' } : undefined}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.065,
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
            transition={{ duration: 0.7, delay: 0.28, ease: [0.2, 0.9, 0.2, 1] }}
          >
            Full stack developer from Mandya, Karnataka. BCA graduate (2026, CGPA 8.19) with 20+
            client projects delivered across React, Django, and Node.js — from UI design and
            backend architecture to deployment.
          </motion.p>
        </div>

        {/* Right visual showcase (stacked cleanly on mobile, right column on desktop) */}
        <motion.div
          ref={stageRef}
          className="pf-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div
            className="pf-stage-inner"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="pf-dev-grid" aria-hidden="true" />
            <div className="pf-glow" aria-hidden="true" />

            {/* Top utility row: Terminal + Status pill (never overlaps portrait) */}
            <div className="pf-top-bar">
              <div className="pf-terminal glass-panel" aria-hidden="true">
                <div className="pf-panel-dots">
                  <i />
                  <i />
                  <i />
                  <span>
                    <Terminal size={11} /> zsh
                  </span>
                </div>
                <code>
                  <span className="pf-prompt">&gt;</span> building digital experiences
                  <span className="pf-cursor">_</span>
                </code>
              </div>

              <div className="pf-status-pill clay-soft">
                <i className="dot" aria-hidden="true" />
                <span>Available for opportunities</span>
              </div>
            </div>

            {/* Central focal portrait frame with unobstructed label strip */}
            <div className="pf-portrait-card">
              <img
                src="/tejas-profile.webp"
                alt="Tejas G — Full Stack Developer"
                width={440}
                height={480}
                loading="eager"
              />
              <div className="pf-portrait-badge">
                <b>Tejas G</b>
                <span>Full Stack Developer · Mandya</span>
              </div>
            </div>

            {/* Bottom deck: Code editor panel + Featured project card (side-by-side on desktop, stacked on mobile) */}
            <div className="pf-bottom-deck">
              <div className="pf-code-card glass-panel" aria-hidden="true">
                <div className="pf-panel-dots">
                  <i />
                  <i />
                  <i />
                  <span>developer.ts</span>
                </div>
                <pre>
                  <code>
                    <span className="tok-k">const</span>{' '}
                    <span className="tok-v">developer</span> ={' '}
                    <span className="tok-s">&quot;Tejas G&quot;</span>;{'\n'}
                    <span className="tok-k">const</span>{' '}
                    <span className="tok-v">focus</span> = [
                    <span className="tok-s">&quot;Frontend&quot;</span>,{' '}
                    <span className="tok-s">&quot;Backend&quot;</span>,{' '}
                    <span className="tok-s">&quot;UI/UX&quot;</span>];
                  </code>
                </pre>
              </div>

              <div className="pf-mini-preview glass-panel">
                <button
                  type="button"
                  className="pf-mini-trigger"
                  onClick={() => onSelectProject?.(featuredProject)}
                  aria-label={`Inspect ${featuredProject.name} details`}
                >
                  <div
                    className="pf-mini-swatch"
                    style={{ background: featuredProject.gradient }}
                  />
                  <div className="pf-mini-info">
                    <small>Featured build</small>
                    <b>{featuredProject.name}</b>
                  </div>
                </button>
                {featuredProject.url && (
                  <a
                    className="pf-mini-link"
                    href={featuredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${featuredProject.name} live website`}
                  >
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Technology badges */}
            <div className="pf-tech-orbit">
              <TechBadge label="React" />
              <TechBadge label="TypeScript" />
              <TechBadge label="Python" />
              <TechBadge label="Django" />
            </div>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          className="cta pf-actions"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <a className="btn p clay-btn" href="#work">
            Explore Projects <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className="btn clay-soft" href="#contact">
            Let’s Work Together
          </a>
          <a
            className="pf-resume-link"
            href={CONTACT_INFO.resumeUrl}
            download="Tejas_CV.pdf"
          >
            Résumé PDF <ArrowDown size={14} aria-hidden="true" />
          </a>
        </motion.div>

        {/* Verified project & experience statistics */}
        <motion.div
          className="pf-meta-strip"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div className="pf-kpi">
            <b>20+</b>
            <span>Client projects</span>
          </div>
          <div className="pf-kpi">
            <b>8.19</b>
            <span>BCA CGPA</span>
          </div>
          <div className="pf-kpi">
            <b>6</b>
            <span>Certifications</span>
          </div>
        </motion.div>
      </div>

      <a className="pf-scroll-cue" href="#exp" aria-label="Scroll to experience">
        <span>Scroll to explore</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
};
