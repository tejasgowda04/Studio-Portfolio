import React from 'react';
import { TECH_ICON_MAP } from '../data/techIcons';
import { TechIcon } from './TechIconSprite';

interface TechBadgeProps {
  label: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ label }) => {
  const meta = TECH_ICON_MAP[label];

  if (!meta) {
    return <span>{label}</span>;
  }

  return (
    <span
      className="tok"
      style={{ '--c': meta.color } as React.CSSProperties}
    >
      <i>
        <TechIcon id={meta.iconId} />
      </i>
      {label}
    </span>
  );
};
