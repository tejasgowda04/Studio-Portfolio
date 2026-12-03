import React, { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapability } from '../hooks/useDeviceCapability';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface HeroScene3DProps {
  ready: boolean;
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ ready }) => {
  const orbRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { isLowPower } = useDeviceCapability();
  const { isIntersecting } = useIntersectionObserver(orbRef, { threshold: 0.02 });

  const stateRef = useRef({
    tx: 0,
    ty: 0,
    ax: 0,
    ay: 0,
    dragging: false,
    rafId: 0,
  });

  const startLoop = useCallback(() => {
    if (reducedMotion || isLowPower) return;
    const s = stateRef.current;
    if (s.rafId) return;

    const step = () => {
      const el = orbRef.current;
      if (!el) {
        s.rafId = 0;
        return;
      }
      s.ax += (s.tx - s.ax) * 0.12;
      s.ay += (s.ty - s.ay) * 0.12;
      el.style.setProperty('--rx', `${(-s.ay * 24).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(s.ax * 28).toFixed(2)}deg`);

      const settled =
        !s.dragging &&
        Math.abs(s.tx - s.ax) < 0.001 &&
        Math.abs(s.ty - s.ay) < 0.001;

      if (settled) {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
        s.rafId = 0;
        return;
      }
      s.rafId = window.requestAnimationFrame(step);
    };

    s.rafId = window.requestAnimationFrame(step);
  }, [isLowPower, reducedMotion]);

  useEffect(() => {
    const s = stateRef.current;
    return () => {
      if (s.rafId) window.cancelAnimationFrame(s.rafId);
    };
  }, []);

  const updateTarget = (clientX: number, clientY: number) => {
    const el = orbRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    stateRef.current.tx = (clientX - rect.left) / rect.width - 0.5;
    stateRef.current.ty = (clientY - rect.top) / rect.height - 0.5;
    startLoop();
  };

  const resetTarget = () => {
    stateRef.current.dragging = false;
    stateRef.current.tx = 0;
    stateRef.current.ty = 0;
    startLoop();
  };

  return (
    <div
      ref={orbRef}
      id="orb"
      className={`orb ${!isIntersecting ? 'paused' : ''}`}
      role="img"
      aria-label="Animated 3D illustration of a website being designed and built"
      style={{
        opacity: ready ? 1 : 0,
        transform: ready ? 'none' : 'translateY(28px)',
        transition: 'opacity 0.9s cubic-bezier(0.2, 0.9, 0.2, 1) 0.25s, transform 0.9s cubic-bezier(0.2, 0.9, 0.2, 1) 0.25s',
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || stateRef.current.dragging) {
          updateTarget(e.clientX, e.clientY);
        }
      }}
      onPointerDown={(e) => {
        stateRef.current.dragging = true;
        updateTarget(e.clientX, e.clientY);
      }}
      onPointerUp={resetTarget}
      onPointerCancel={resetTarget}
      onPointerLeave={resetTarget}
    >
      <div className="oi">
        <div className="blob" />

        <div className="fz bw" style={{ '--z': '30px' } as React.CSSProperties}>
          <div>
            <div className="bt">
              <i />
              <i />
              <i />
              <em>yourbusiness.com</em>
            </div>
            <div className="bb">
              <div className="nv">
                <span className="sk" style={{ '--k': 0 } as React.CSSProperties} />
                <span className="sk" style={{ '--k': 1 } as React.CSSProperties} />
                <span className="sk" style={{ '--k': 1 } as React.CSSProperties} />
                <span
                  className="sk"
                  style={{ '--k': 2, '--c': '#A5622B' } as React.CSSProperties}
                />
              </div>
              <div
                className="sk"
                style={{ '--k': 3, height: 16, width: '72%' } as React.CSSProperties}
              />
              <div
                className="sk"
                style={{ '--k': 4, height: 16, width: '48%' } as React.CSSProperties}
              />
              <div
                className="sk"
                style={{ '--k': 5, height: 6, width: '60%' } as React.CSSProperties}
              />
              <div
                className="sk"
                style={
                  {
                    '--k': 6,
                    height: 22,
                    width: '30%',
                    borderRadius: 99,
                    '--c': '#A5622B',
                  } as React.CSSProperties
                }
              />
              <div className="sk im" style={{ '--k': 7 } as React.CSSProperties} />
            </div>
          </div>
        </div>

        <div className="fz ph2" style={{ '--z': '90px' } as React.CSSProperties}>
          <div className="sk im" style={{ '--k': 3, height: 70 } as React.CSSProperties} />
          <div
            className="sk"
            style={{ '--k': 4, height: 10, width: '80%' } as React.CSSProperties}
          />
          <div className="sk" style={{ '--k': 5, height: 6 } as React.CSSProperties} />
          <div
            className="sk"
            style={
              {
                '--k': 6,
                height: 18,
                width: '55%',
                borderRadius: 99,
                '--c': '#A5622B',
              } as React.CSSProperties
            }
          />
        </div>

        <div className="fz sw" style={{ '--z': '120px' } as React.CSSProperties}>
          <div style={{ display: 'flex' }}>
            <i style={{ background: '#1B1511' }} />
            <i style={{ background: '#A5622B' }} />
            <i style={{ background: '#D4A15B' }} />
            <i style={{ background: '#CBD3BF' }} />
          </div>
        </div>

        <div className="wk" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path
              d="M3 2l17 8-7 2-2 7z"
              fill="#1B1511"
              stroke="#fff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span>Tejas</span>
        </div>
      </div>
    </div>
  );
};
