import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { ProjectMockup } from './ProjectMockup';
import { TechBadge } from './TechBadge';
import { CONTACT_INFO } from '../data/studio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [dragY, setDragY] = useState(0);
  const dragStartRef = useRef<number | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      sheetRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      setDragY(0);
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  const handleGrabDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = e.clientY;
    setDragY(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleGrabMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    setDragY(Math.max(0, e.clientY - dragStartRef.current));
  };

  const handleGrabUp = () => {
    if (dragY > 110) {
      onClose();
    } else {
      setDragY(0);
    }
    dragStartRef.current = null;
  };

  return (
    <AnimatePresence>
      {project && (
        <div id="sheet" role="dialog" aria-modal="true" aria-label={`${project.name} project details`}>
          <motion.div
            className="sb"
            onClick={onClose}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.div
            ref={sheetRef}
            className="sp"
            tabIndex={-1}
            initial={reducedMotion ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: dragY, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
          >
            <div
              className="grab"
              onPointerDown={handleGrabDown}
              onPointerMove={handleGrabMove}
              onPointerUp={handleGrabUp}
              onPointerCancel={handleGrabUp}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid var(--line)',
                background: 'rgba(247,242,234,0.85)',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                zIndex: 5,
              }}
            >
              <X size={16} />
            </button>

            <ProjectMockup project={project} />

            <h3>{project.name}</h3>
            <div className="m">{project.location}</div>
            <p>{project.description}</p>

            <div className="chips" style={{ marginBottom: 22 }}>
              {project.tags.map((tag) => (
                <TechBadge key={tag} label={tag} />
              ))}
            </div>

            {project.url ? (
              <a
                className="btn p"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live site <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <a
                className="btn p"
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                  `Website like ${project.name}`
                )}`}
              >
                Get a site like this
              </a>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
