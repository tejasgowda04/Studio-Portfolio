import React from 'react';
import type { ProjectItem } from '../types';

interface ProjectMockupProps {
  project: ProjectItem;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ project }) => {
  return (
    <div className="mock" style={{ background: project.gradient }}>
      <nav>
        <b>{project.name.split(' ')[0]}</b>
        <span>
          {project.navItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </nav>
      <div>
        <h4>{project.headline}</h4>
        <p>{project.subline}</p>
        <span className="bt2">{project.ctaLabel}</span>
      </div>
    </div>
  );
};
