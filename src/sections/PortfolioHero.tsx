import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { CONTACT_INFO } from '../data/studio';
import { ProjectMockup } from '../components/ProjectMockup';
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

  const mainProject = PROJECTS[0]; // Sri Sai Interiors
  const topProject = PROJECTS[1]; // Ambara Architects & Construction
  const bottomProject = PROJECTS[5]; // LockIn Trading Journal

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isLowPower || !isFinePointer) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 8).toFixed(2)),
      ry: Number((x * 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const openProject = (project: ProjectItem) => {
    onSelectProject?.(project);
  };

  return (
    <section className="hero hero-bg pf-hero" id="pfh">
      <div className="w pf-grid">
        {/* Left column: Editorial portfolio intro */}
        <div className="pf-left">
          <motion.span
            className="eye"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
          >
            Selected work · Digital portfolio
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
            client projects delivered across React, Django, and Node.js — from brand UI and
            backend APIs to live launch.
          </motion.p>

          <motion.div
            className="cta"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.2, 0.9, 0.2, 1] }}
          >
            <a className="btn p" href="#work">
              Explore Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn" href="#contact">
              Let’s Work Together
            </a>
            <a className="pf-resume-link" href={CONTACT_INFO.resumeUrl} download>
              Résumé PDF <ArrowDown size={14} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="pf-meta-strip"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.48, ease: [0.2, 0.9, 0.2, 1] }}
          >
            <div className="pf-founder-chip">
              <img
                src="/tejas-profile.webp"
                alt="Tejas G — Full Stack Developer"
                width={38}
                height={38}
              />
              <div>
                <b>Tejas G</b>
                <span>Mandya, Karnataka</span>
              </div>
            </div>

            <div className="pf-kpi">
              <b>20+</b>
              <span>Client projects</span>
            </div>

            <div className="pf-kpi">
              <b>8.19</b>
              <span>BCA CGPA</span>
            </div>
          </motion.div>
        </div>

        {/* Right column: Layered interactive project collage */}
        <motion.div
          ref={stageRef}
          className="pf-collage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div
            className="pf-collage-stage"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="pf-glow" aria-hidden="true" />

            {/* Central featured browser card */}
            <button
              type="button"
              className="pf-shot pf-shot-main"
              onClick={() => openProject(mainProject)}
              aria-label={`Inspect ${mainProject.name}`}
            >
              <div className="pf-chrome">
                <i />
                <i />
                <i />
                <em>ss-interiors.vercel.app</em>
                <span className="pf-live-pill">Live</span>
              </div>
              <ProjectMockup project={mainProject} />
              <div className="pf-shot-foot">
                <div>
                  <b>{mainProject.name}</b>
                  <small>{mainProject.location}</small>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </div>
              <div className="pf-shot-tech">
                {mainProject.tags.slice(0, 3).map((tag) => (
                  <TechBadge key={tag} label={tag} />
                ))}
              </div>
            </button>

            {/* Floating top-right card */}
            <button
              type="button"
              className="pf-shot pf-shot-top"
              onClick={() => openProject(topProject)}
              aria-label={`Inspect ${topProject.name}`}
            >
              <div className="pf-chrome">
                <i />
                <i />
                <i />
                <em>ambaraarcon.in</em>
              </div>
              <ProjectMockup project={topProject} />
              <div className="pf-shot-foot">
                <b>{topProject.name}</b>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </button>

            {/* Floating bottom-left card */}
            <button
              type="button"
              className="pf-shot pf-shot-bot"
              onClick={() => openProject(bottomProject)}
              aria-label={`Inspect ${bottomProject.name}`}
            >
              <div className="pf-chrome">
                <i />
                <i />
                <i />
                <em>lockintrade.vercel.app</em>
              </div>
              <ProjectMockup project={bottomProject} />
              <div className="pf-shot-foot">
                <b>{bottomProject.name}</b>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </button>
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
