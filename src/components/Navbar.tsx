import React from 'react';
import { motion } from 'motion/react';
import logoImg from '../assets/logo.png';
import type { ViewMode } from '../types';

interface NavbarProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  isTransitioning: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  ready: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  onModeChange,
  isTransitioning,
  menuOpen,
  onToggleMenu,
  ready,
}) => {
  return (
    <header
      className="bar"
      style={{
        opacity: ready ? 1 : 0,
        transform: ready ? 'none' : 'translateY(-16px)',
        transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.2, 0.9, 0.2, 1)',
      }}
    >
      <a className="logo" href="#top" aria-label="Tejas G Studio, home">
        <img src={logoImg} alt="Tejas G Studio" width={126} height={41} />
      </a>

      <nav className="dn" aria-label="Main">
        {mode === 'portfolio' ? (
          <>
            <a href="#exp">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#work">Work</a>
            <a href="#certs">Certificates</a>
          </>
        ) : (
          <>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#certs">Certificates</a>
          </>
        )}
      </nav>

      <div className="r">
        <div
          className="nav-toggle"
          role="tablist"
          aria-label="Switch experience"
        >
          {(['studio', 'portfolio'] as const).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                disabled={isTransitioning}
                className={active ? 'active' : ''}
                onClick={() => onModeChange(tab)}
              >
                {active && (
                  <motion.span
                    layoutId="nav-toggle-pill"
                    className="nav-toggle-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-toggle-label">
                  {tab === 'studio' ? 'Studio' : 'Portfolio'}
                </span>
              </button>
            );
          })}
        </div>

        <a className="pill nav-cta" href="#contact">
          {mode === 'portfolio' ? 'Hire me' : 'Start a project'}
        </a>

        <button
          id="mb"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={onToggleMenu}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  );
};
