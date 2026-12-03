import React from 'react';
import { motion } from 'motion/react';
import type { ViewMode } from '../types';

interface ModeSwitcherProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
  disabled?: boolean;
}

export const ModeSwitcher: React.FC<ModeSwitcherProps> = ({
  mode,
  onChange,
  disabled = false,
}) => {
  return (
    <div
      className="dock-wrap"
      role="tablist"
      aria-label="Choose view"
    >
      <div className="dock-glass">
        {(['studio', 'portfolio'] as const).map((tab) => {
          const active = mode === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={disabled}
              className={`dock-btn ${active ? 'active' : ''}`}
              onClick={() => onChange(tab)}
            >
              {active && (
                <motion.span
                  layoutId="dock-active-pill"
                  className="dock-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="dock-label">
                {tab === 'studio' ? 'Studio' : 'Portfolio'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
