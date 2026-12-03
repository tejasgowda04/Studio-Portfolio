import React from 'react';
import logoImg from '../assets/logo.png';
import type { ViewMode } from '../types';

interface FooterProps {
  mode: ViewMode;
}

export const Footer: React.FC<FooterProps> = ({ mode }) => {
  return (
    <footer>
      <div className="w">
        <img className="flg" src={logoImg} alt="Tejas G Studio" width={140} height={46} />
        <nav aria-label="Footer">
          {mode === 'portfolio' ? (
            <>
              <a href="#exp">Experience</a>
              <a href="#skills">Skills</a>
              <a href="#work">Work</a>
              <a href="#certs">Certificates</a>
              <a href="#contact">Contact</a>
            </>
          ) : (
            <>
              <a href="#services">Services</a>
              <a href="#work">Work</a>
              <a href="#process">Process</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </>
          )}
        </nav>
        <div className="fb">
          <span>© 2026 Tejas G Studio · Mandya, Karnataka, India</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};
