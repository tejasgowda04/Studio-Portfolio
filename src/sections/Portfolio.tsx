import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS, SOFTWARE_BUILDS } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectMockup } from '../components/ProjectMockup';
import { PreviewQueueProvider } from '../components/PreviewQueueContext';
import { SectionHeading } from '../components/SectionHeading';
import { TechBadge } from '../components/TechBadge';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ProjectItem } from '../types';

interface PortfolioProps {
  onSelectProject: (project: ProjectItem) => void;
}

const INITIAL_LIMIT = 6;

function padNumber(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  const { canHover } = useDeviceCapability();
  const reducedMotion = useReducedMotion();
  const moreHeadRef = useRef<HTMLDivElement>(null);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured && p.url),
    []
  );

  const otherProjects = useMemo(() => PROJECTS.filter((p) => !p.featured), []);

  const categories = useMemo(() => {
    const unique: string[] = ['All'];
    otherProjects.forEach((p) => {
      if (!unique.includes(p.category)) unique.push(p.category);
    });
    return unique;
  }, [otherProjects]);

  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [hoverPos, setHoverPos] = useState({ left: 0, top: 0 });

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return otherProjects;
    return otherProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, otherProjects]);

  const visibleProjects = useMemo(() => {
    if (showAll) return filteredProjects;
    return filteredProjects.slice(0, INITIAL_LIMIT);
  }, [filteredProjects, showAll]);

  const categoryCount = (category: string) =>
    category === 'All'
      ? otherProjects.length
      : otherProjects.filter((p) => p.category === category).length;

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    setShowAll(false);
  };

  const handleToggleShowAll = () => {
    const next = !showAll;
    setShowAll(next);
    if (!next && moreHeadRef.current) {
      moreHeadRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRowPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!canHover) return;
    setHoverPos({
      left: Math.min(e.clientX + 24, window.innerWidth - 310),
      top: Math.min(e.clientY - 70, window.innerHeight - 220),
    });
  };

  return (
    <>
      <section id="work">
        <div className="w">
          <SectionHeading
            eyebrow="Selected work"
            titlePrefix="Websites we’ve"
            titleEmphasis="launched"
            subtitle="Live client websites, previewed right here. Tap View to open any full site."
          />

          <PreviewQueueProvider>
            <div className="stack">
              {featuredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          </PreviewQueueProvider>

          <div className="wxhead" ref={moreHeadRef}>
            <h3>More work</h3>
            <span>
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </div>

          <div className="wxf" role="group" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={activeCategory === cat ? 'on' : ''}
                onClick={() => handleCategorySelect(cat)}
              >
                {cat}
                <small>{categoryCount(cat)}</small>
              </button>
            ))}
          </div>

          <ul
            className="wxls"
            onPointerMove={handleRowPointerMove}
            onPointerLeave={() => setHoveredProject(null)}
          >
            {visibleProjects.map((project, idx) => (
              <motion.li
                key={project.id}
                className="wxrow"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (idx % INITIAL_LIMIT) * 0.04 }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  onPointerEnter={() => {
                    if (canHover) setHoveredProject(project);
                  }}
                >
                  <span className="wn">{padNumber(idx + 1)}</span>
                  <span className="wtx">
                    <b>{project.name}</b>
                    <small>
                      {project.category} · {project.location}
                    </small>
                  </span>
                  <span className="wfe">{project.url ? 'Live' : ''}</span>
                  <i className="wa" aria-hidden="true">
                    ↗
                  </i>
                </button>
              </motion.li>
            ))}
          </ul>

          {filteredProjects.length > INITIAL_LIMIT && (
            <div className="wxm">
              <button className="btn" type="button" onClick={handleToggleShowAll}>
                {showAll
                  ? 'Show less ↑'
                  : `Show all ${filteredProjects.length} projects ↓`}
              </button>
            </div>
          )}
        </div>

        {canHover && hoveredProject && (
          <div
            className="wxh on"
            aria-hidden="true"
            style={{ left: hoverPos.left, top: hoverPos.top }}
          >
            <ProjectMockup project={hoveredProject} />
          </div>
        )}
      </section>

      <section>
        <div className="w">
          <SectionHeading
            eyebrow="Software"
            titlePrefix="Full stack"
            titleEmphasis="builds"
            subtitle="Applications built with Python and Django."
          />

          <div className="snap">
            {SOFTWARE_BUILDS.map((build, idx) => (
              <motion.div
                key={build.title}
                className="card"
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.2, 0.9, 0.2, 1],
                }}
              >
                <small>{build.badge}</small>
                <h3>{build.title}</h3>
                <p>{build.description}</p>
                <div className="chips">
                  {build.tags.map((tag) => (
                    <TechBadge key={tag} label={tag} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
