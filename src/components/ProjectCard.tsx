import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types';
import { LivePreview } from './LivePreview';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = React.memo(
  ({ project, index, onSelect }) => {
    const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      if ((e.target as HTMLElement).closest('a')) return;
      onSelect(project);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
      if ((e.key === 'Enter' || e.key === ' ') && !(e.target as HTMLElement).closest('a')) {
        e.preventDefault();
        onSelect(project);
      }
    };

    return (
      <article
        className="card proj"
        style={{ '--i': index } as React.CSSProperties}
        tabIndex={0}
        aria-label={`${project.name} project details`}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <LivePreview project={project} />

        <div className="pinfo">
          <div>
            <h3>{project.name}</h3>
            <small>{project.location}</small>
          </div>
          <a
            className="vbtn"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} live site`}
          >
            View <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }
);
