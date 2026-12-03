import React, { useCallback, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';
import { SectionHeading } from '../components/SectionHeading';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Certificates: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { isLowPower } = useDeviceCapability();

  const updateCoverflow = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.xc'));
    const flat = grid.scrollWidth <= grid.clientWidth + 2;
    const gridRect = grid.getBoundingClientRect();
    const mid = gridRect.left + gridRect.width / 2;

    cards.forEach((card) => {
      let d = 0;
      if (!flat && !reducedMotion) {
        const b = card.getBoundingClientRect();
        d = Math.max(-1.5, Math.min(1.5, (b.left + b.width / 2 - mid) / b.width));
      }
      card.style.setProperty('--ry', `${(-d * 26).toFixed(2)}deg`);
      card.style.setProperty('--sc', (1 - Math.min(1, Math.abs(d)) * 0.07).toFixed(3));
    });
  }, [reducedMotion]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateCoverflow();
        });
      }
    };

    updateCoverflow();
    grid.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateCoverflow, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      grid.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateCoverflow);
    };
  }, [updateCoverflow]);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || isLowPower) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    card.style.setProperty('--tx', `${((x - 0.5) * 26).toFixed(2)}deg`);
    card.style.setProperty('--ty', `${((0.5 - y) * 20).toFixed(2)}deg`);
    card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    card.classList.add('act');
  };

  const handleLeave = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.classList.remove('act');
    card.style.setProperty('--tx', '0deg');
    card.style.setProperty('--ty', '0deg');
  };

  return (
    <section id="certs">
      <div className="w">
        <SectionHeading
          eyebrow="Credentials"
          titlePrefix="Certified,"
          titleEmphasis="always learning"
          subtitle="Six certifications from Anthropic, Notion and Ethnotech Academy. Move your cursor (or finger) over a card."
        />

        <div className="xcg" ref={gridRef}>
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              className="xc"
              onPointerMove={handleMove}
              onPointerDown={handleMove}
              onPointerLeave={handleLeave}
              onPointerCancel={handleLeave}
              onPointerUp={(e) => {
                if (e.pointerType !== 'mouse') handleLeave(e);
              }}
            >
              <div className="xci">
                <div className="xcl" />
                <div className="xct">
                  <small>{cert.issuer}</small>
                  <span className="xcs">
                    <Check size={24} strokeWidth={1.8} color="#fff" aria-hidden="true" />
                  </span>
                </div>
                <h3>{cert.title}</h3>
                <div className="xcb">
                  <div className="xm">
                    <span>{cert.issued}</span>
                    {cert.expires && <span>{cert.expires}</span>}
                    {cert.credentialId && <code>{cert.credentialId}</code>}
                  </div>
                  <b>{cert.recipient}</b>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
