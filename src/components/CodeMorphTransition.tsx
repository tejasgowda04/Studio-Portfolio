import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ViewMode } from '../types';

interface CodeMorphTransitionProps {
  active: boolean;
  targetMode: ViewMode;
}

export const CodeMorphTransition: React.FC<CodeMorphTransitionProps> = ({
  active,
  targetMode,
}) => {
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<'init' | 'code' | 'wireframe' | 'reveal'>('init');
  const toPortfolio = targetMode === 'portfolio';

  useEffect(() => {
    if (!active || reducedMotion) {
      setStage('init');
      return;
    }

    setStage('init');
    const t1 = window.setTimeout(() => setStage('code'), 120);
    const t2 = window.setTimeout(() => setStage('wireframe'), 420);
    const t3 = window.setTimeout(() => setStage('reveal'), 800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [active, reducedMotion]);

  const codeLines = toPortfolio
    ? [
        { k: 'const', v: 'experience', op: '=', s: '"Portfolio"', end: ';' },
        { tag: '<ProjectShowcase', prop: 'clients="20+"', close: '/>' },
        { fn: 'renderDigitalExperience', args: '()' },
      ]
    : [
        { fn: 'deconstruct', args: '(<ProjectShowcase />)' },
        { k: 'const', v: 'experience', op: '=', s: '"Studio"', end: ';' },
        { fn: 'renderCreativeStudio', args: '()' },
      ];

  const wireframeLabels = toPortfolio
    ? ['<PortfolioHero />', '<ExperienceTimeline />', '<ProjectGrid />']
    : ['<StudioHero />', '<ServicesAccordion />', '<ProcessPath />'];

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="cmorph-overlay"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: reducedMotion ? 1 : 1.02,
            transition: { duration: reducedMotion ? 0.16 : 0.28, ease: [0.2, 0.9, 0.2, 1] },
          }}
          transition={{ duration: reducedMotion ? 0.12 : 0.18 }}
        >
          {reducedMotion ? (
            <div className="cmorph-reduced" />
          ) : (
            <div className="cmorph-canvas">
              {/* Technical grid & scanning laser line */}
              <div className="cmorph-grid" />
              <motion.div
                className="cmorph-scan"
                initial={{ top: '0%', opacity: 0 }}
                animate={{ top: ['0%', '100%'], opacity: [0, 0.9, 0] }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
              />

              {/* Top technical HUD bar */}
              <div className="cmorph-hud">
                <span>TEJAS G STUDIO // CODE MORPH</span>
                <span className="cmorph-badge">
                  {stage === 'init' && '01 · INIT WORKSPACE'}
                  {stage === 'code' && '02 · COMPILING AST'}
                  {stage === 'wireframe' && '03 · ASSEMBLING UI'}
                  {stage === 'reveal' && '04 · RENDERING VIEW'}
                </span>
              </div>

              {/* Main split workspace: Code -> Nodes -> Wireframe Assembly */}
              <div className="cmorph-stage">
                {/* Left: Syntax-highlighted code block */}
                <motion.div
                  className="cmorph-code"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{
                    opacity: stage === 'reveal' ? 0.25 : 1,
                    y: 0,
                    scale: stage === 'wireframe' ? 0.97 : 1,
                  }}
                  transition={{ duration: 0.28, ease: [0.2, 0.9, 0.2, 1] }}
                >
                  <div className="cmorph-code-head">
                    <i />
                    <i />
                    <i />
                    <span>{toPortfolio ? 'portfolio.tsx' : 'studio.tsx'}</span>
                  </div>

                  <div className="cmorph-lines">
                    <div className="cmorph-line cmorph-prompt">
                      <span>&gt;</span> {toPortfolio ? 'morph --to portfolio' : 'morph --to studio'}
                      <span className="cmorph-cur">_</span>
                    </div>

                    {codeLines.map((line, idx) => (
                      <motion.div
                        key={idx}
                        className="cmorph-line"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{
                          opacity: stage === 'init' ? 0.25 : 1,
                          x: 0,
                        }}
                        transition={{ duration: 0.22, delay: idx * 0.07 }}
                      >
                        {'k' in line && (
                          <>
                            <span className="cm-kw">{line.k}</span>{' '}
                            <span className="cm-var">{line.v}</span>{' '}
                            <span className="cm-op">{line.op}</span>{' '}
                            <span className="cm-str">{line.s}</span>
                            <span className="cm-op">{line.end}</span>
                          </>
                        )}
                        {'tag' in line && (
                          <>
                            <span className="cm-tag">{line.tag}</span>{' '}
                            <span className="cm-prop">{line.prop}</span>{' '}
                            <span className="cm-tag">{line.close}</span>
                          </>
                        )}
                        {'fn' in line && (
                          <>
                            <span className="cm-fn">{line.fn}</span>
                            <span className="cm-op">{line.args};</span>
                          </>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Center: Animated SVG data-flow connectors */}
                <svg className="cmorph-links" viewBox="0 0 120 160" fill="none">
                  <motion.path
                    d="M 0,40 C 50,40 70,25 120,25"
                    stroke="#D4A15B"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{
                      pathLength: stage === 'init' ? 0.2 : 1,
                      opacity: stage === 'init' ? 0.3 : 0.9,
                    }}
                    transition={{ duration: 0.35 }}
                  />
                  <motion.path
                    d="M 0,80 C 50,80 70,80 120,80"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{
                      pathLength: stage === 'init' ? 0.1 : 1,
                      opacity: stage === 'init' ? 0.3 : 0.85,
                    }}
                    transition={{ duration: 0.35, delay: 0.08 }}
                  />
                  <motion.path
                    d="M 0,120 C 50,120 70,135 120,135"
                    stroke="#4ADE80"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{
                      pathLength: stage === 'init' ? 0.1 : 1,
                      opacity: stage === 'init' ? 0.3 : 0.85,
                    }}
                    transition={{ duration: 0.35, delay: 0.14 }}
                  />
                </svg>

                {/* Right: UI Wireframe & Component Bounding Box Assembly */}
                <motion.div
                  className="cmorph-wireframe"
                  initial={{ opacity: 0.35, scale: 0.94 }}
                  animate={{
                    opacity: 1,
                    scale: stage === 'reveal' ? 1.03 : 1,
                  }}
                  transition={{ duration: 0.32, ease: [0.2, 0.9, 0.2, 1] }}
                >
                  <div className="cm-wf-nav">
                    <span className="cm-wf-dot" />
                    <span className="cm-wf-bar w-24" />
                    <span className="cm-wf-pill" />
                  </div>

                  <div className="cm-wf-grid">
                    {wireframeLabels.map((label, idx) => (
                      <motion.div
                        key={label}
                        className="cm-wf-box"
                        initial={{ opacity: 0, y: 18, scale: 0.95 }}
                        animate={{
                          opacity: stage === 'init' ? 0.15 : 1,
                          y: stage === 'init' ? 12 : 0,
                          scale: 1,
                        }}
                        transition={{
                          duration: 0.28,
                          delay: stage === 'wireframe' ? idx * 0.06 : 0,
                          ease: [0.2, 0.9, 0.2, 1],
                        }}
                      >
                        <code>{label}</code>
                        <div className="cm-wf-lines">
                          <span />
                          <span />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
