import React, { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '../types';
import { ProjectMockup } from './ProjectMockup';
import { usePreviewQueue } from './PreviewQueueContext';
import { useDeviceCapability } from '../hooks/useDeviceCapability';

interface LivePreviewProps {
  project: ProjectItem;
}

function getHostname(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export const LivePreview: React.FC<LivePreviewProps> = ({ project }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { activeIds, requestSlot, releaseSlot } = usePreviewQueue();
  const { isLowPower } = useDeviceCapability();

  const isActive = activeIds.includes(project.id);
  const [scale, setScale] = useState(0.3);
  const [frameHeight, setFrameHeight] = useState(1800);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Measure container for accurate responsive 1280px desktop-scaled preview
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        const sc = w / 1280;
        setScale(sc);
        setFrameHeight(Math.ceil(h / sc));
      }
    };

    updateSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    ro?.observe(el);
    window.addEventListener('resize', updateSize, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Viewport observer: preload when approaching viewport, release only when far offscreen
  useEffect(() => {
    if (isLowPower || !project.url) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestSlot(project.id);
        } else {
          releaseSlot(project.id);
        }
      },
      { threshold: 0.01, rootMargin: '500px 0px 600px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      releaseSlot(project.id);
    };
  }, [isLowPower, project.id, project.url, requestSlot, releaseSlot]);

  // Reset ready/failed state when deactivated
  useEffect(() => {
    if (!isActive) {
      setReady(false);
      setFailed(false);
    }
  }, [isActive]);

  // Fallback timeout if external site blocks framing or fails to load
  useEffect(() => {
    if (!isActive || ready || failed) return;
    const timeout = window.setTimeout(() => {
      setFailed(true);
    }, 10000);
    return () => window.clearTimeout(timeout);
  }, [isActive, ready, failed]);

  // Listen for postMessage tg-ready from sites that support it
  useEffect(() => {
    if (!isActive || failed) return;
    const onMessage = (e: MessageEvent) => {
      if (e.data === 'tg-ready' && iframeRef.current?.contentWindow === e.source) {
        setReady(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isActive, failed]);

  const iframeSrc = project.url
    ? `${project.url}${project.url.includes('?') ? '&' : '?'}preview=1`
    : '';

  return (
    <div className="live">
      <div className="lb">
        <i />
        <i />
        <i />
        <em>{getHostname(project.url)}</em>
        <b className="lvb">Live</b>
      </div>

      <div ref={containerRef} className={`lv ${ready ? 'ok' : ''}`}>
        {/* Instant visual representation — visible immediately with zero loading screen */}
        <ProjectMockup project={project} />

        {/* Progressive live iframe loads in background and replaces static preview on load */}
        {isActive && !failed && !isLowPower && iframeSrc && (
          <iframe
            ref={iframeRef}
            src={iframeSrc}
            title={`Live preview of ${project.name}`}
            tabIndex={-1}
            aria-hidden="true"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-forms"
            className={ready ? 'ready' : ''}
            style={{
              height: `${frameHeight}px`,
              transform: `scale(${scale})`,
            }}
            onLoad={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
};
