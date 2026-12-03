import React from 'react';
import type { ViewMode } from '../types';

interface ModeSwitcherProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ModeSwitcher: React.FC<ModeSwitcherProps> = ({ mode, onChange }) => {
  return (
    <div
      className={`mt ${mode === 'portfolio' ? 'pf' : ''}`}
      role="tablist"
      aria-label="Choose view"
    >
      <i className="mi" aria-hidden="true" />
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'studio'}
        onClick={() => onChange('studio')}
      >
        Studio
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'portfolio'}
        onClick={() => onChange('portfolio')}
      >
        Portfolio
      </button>
    </div>
  );
};
