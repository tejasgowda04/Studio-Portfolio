import React, { useEffect } from 'react';
import { useScrollLock } from '../hooks/useScrollLock';
import type { ViewMode } from '../types';

interface MobileMenuProps {
  mode: ViewMode;
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ mode, isOpen, onClose }) => {
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const links =
    mode === 'portfolio'
      ? [
          { href: '#exp', label: 'Experience' },
          { href: '#skills', label: 'Skills' },
          { href: '#work', label: 'Work' },
          { href: '#certs', label: 'Certificates' },
          { href: '#contact', label: 'Contact' },
        ]
      : [
          { href: '#services', label: 'Services' },
          { href: '#work', label: 'Work' },
          { href: '#process', label: 'Process' },
          { href: '#about', label: 'About' },
          { href: '#certs', label: 'Certificates' },
          { href: '#contact', label: 'Contact' },
        ];

  return (
    <nav id="menu" className={isOpen ? 'open' : ''} aria-label="Menu" aria-hidden={!isOpen}>
      {links.map((item, idx) => (
        <a
          key={item.href}
          href={item.href}
          style={{ '--i': idx } as React.CSSProperties}
          tabIndex={isOpen ? 0 : -1}
          onClick={onClose}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};
