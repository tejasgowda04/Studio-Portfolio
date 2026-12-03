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
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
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

  // Viewport observer: request preview slot when approaching viewport, release when scrolled away
  useEffect(() => {
    if (isLowPower || !project.url) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          requestSlot(project.id);
        } else if (entry.intersectionRatio === 0) {
          releaseSlot(project.id);
        }
      },
      { threshold: [0, 0.35], rootMargin: '200px 0px 260px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      releaseSlot(project.id);
    };
  }, [isLowPower, project.id, project.url, requestSlot, releaseSlot]);

  // Reset states when deactivated
  useEffect(() => {
    if (!isActive) {
      setProgress(0);
      setLoaded(false);
      setReady(false);
      setFailed(false);
    }
  }, [isActive]);

  // Progress animation & graceful timeout handling
  useEffect(() => {
    if (!isActive || ready || failed) return;

    const start = performance.now();
    const loadTimestampRef = { time: loaded ? performance.now() : 0 };

    const interval = window.setInterval(() => {
      const now = performance.now();
      if (loaded) {
        const elapsedSinceLoad = now - loadTimestampRef.time;
        setProgress(38 + 58 * Math.min(1, elapsedSinceLoad / 2600));
      } else {
        setProgress(38 * (1 - Math.exp(-(now - start) / 2200)));
      }
    }, 120);

    const readyTimer = loaded
      ? window.setTimeout(() => {
          setProgress(100);
          setReady(true);
        }, 1800)
      : 0;

    // Fallback timeout if external site blocks framing or takes >12s
    const hardTimeout = window.setTimeout(() => {
      if (!loaded) {
        setFailed(true);
      } else {
        setProgress(100);
        setReady(true);
      }
    }, 12000);

    return () => {
      window.clearInterval(interval);
      if (readyTimer) window.clearTimeout(readyTimer);
      window.clearTimeout(hardTimeout);
    };
  }, [isActive, loaded, ready, failed]);

  // Listen for postMessage tg-ready from sites that support it
  useEffect(() => {
    if (!isActive || failed) return;
    const onMessage = (e: MessageEvent) => {
      if (e.data === 'tg-ready' && iframeRef.current?.contentWindow === e.source) {
        setProgress(100);
        setReady(true);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isActive, failed]);

  const statusText =
    progress >= 100
      ? 'Ready'
      : progress < 40
        ? 'Connecting'
        : progress < 80
          ? 'Loading homepage'
          : 'Finishing touches';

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
        <ProjectMockup project={project} />

        {isActive && !failed && !isLowPower && iframeSrc && (
          <>
            {!ready && (
              <div className="pl" aria-hidden="true">
                <div className="pbar">
                  <b style={{ width: `${Math.round(progress)}%` }} />
                </div>
                <div className="pm">
                  <span>{statusText}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
              </div>
            )}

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
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
            />
          </>
        )}
      </div>
    </div>
  );
};
