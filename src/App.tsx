import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Portfolio } from './sections/Portfolio';
import { NotFound } from './components/NotFound';
import type { ProjectItem, ViewMode } from './types';

const Experience = lazy(() =>
  import('./sections/Experience').then((m) => ({ default: m.Experience }))
);
const Skills = lazy(() =>
  import('./sections/Skills').then((m) => ({ default: m.Skills }))
);
const Certificates = lazy(() =>
  import('./sections/Certificates').then((m) => ({ default: m.Certificates }))
);
const Process = lazy(() =>
  import('./sections/Process').then((m) => ({ default: m.Process }))
);
const Profile = lazy(() =>
  import('./sections/Profile').then((m) => ({ default: m.Profile }))
);
const Contact = lazy(() =>
  import('./sections/Contact').then((m) => ({ default: m.Contact }))
);

function getInitialMode(): ViewMode {
  if (typeof window === 'undefined') return 'studio';
  if (
    /portfolio|#pf\b/.test(window.location.hash) ||
    /mode=portfolio/.test(window.location.search)
  ) {
    return 'portfolio';
  }
  return 'studio';
}

function isUnknownPath(): boolean {
  if (typeof window === 'undefined') return false;
  const p = window.location.pathname;
  return p !== '/' && p !== '/index.html';
}

export function App() {
  const [mode, setMode] = useState<ViewMode>(getInitialMode);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [ready, setReady] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<ViewMode>(mode);
  const [notFound, setNotFound] = useState(isUnknownPath);

  useEffect(() => {
    document.title =
      mode === 'portfolio'
        ? 'Tejas G | Full Stack Developer Portfolio'
        : 'Tejas G Studio — Web Design & Development';
  }, [mode]);

  const handleModeChange = useCallback(
    (nextMode: ViewMode) => {
      if (nextMode === mode || isTransitioning) return;
      setTransitionTarget(nextMode);
      setIsTransitioning(true);
      setMenuOpen(false);

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const midpointMs = reduced ? 90 : 460;
      const endMs = reduced ? 200 : 1000;

      window.setTimeout(() => {
        setMode(nextMode);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        try {
          window.history.replaceState(
            null,
            '',
            nextMode === 'portfolio'
              ? '#portfolio'
              : `${window.location.pathname}${window.location.search}`
          );
        } catch {
          // Ignore history API errors
        }
      }, midpointMs);

      window.setTimeout(() => {
        setIsTransitioning(false);
      }, endMs);
    },
    [mode, isTransitioning]
  );

  const handleLoaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  const handleGoHome = useCallback(() => {
    try {
      window.history.replaceState(null, '', '/');
    } catch {
      // Ignore history API errors
    }
    setNotFound(false);
  }, []);

  return (
    <MainLayout
      mode={mode}
      onModeChange={handleModeChange}
      isTransitioning={isTransitioning}
      transitionTarget={transitionTarget}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen((o) => !o)}
      onCloseMenu={() => setMenuOpen(false)}
      selectedProject={selectedProject}
      onCloseModal={() => setSelectedProject(null)}
      ready={ready}
      onLoaderComplete={handleLoaderComplete}
    >
      {notFound ? (
        <NotFound onGoHome={handleGoHome} />
      ) : mode === 'portfolio' ? (
        <>
          <Hero
            mode="portfolio"
            ready={ready}
            onSelectProject={setSelectedProject}
          />
          <Suspense fallback={null}>
            <Experience />
            <Skills />
          </Suspense>
          <Portfolio onSelectProject={setSelectedProject} />
          <Suspense fallback={null}>
            <Certificates />
            <Contact mode="portfolio" />
          </Suspense>
        </>
      ) : (
        <>
          <Hero mode="studio" ready={ready} />
          <About />
          <Services />
          <Portfolio onSelectProject={setSelectedProject} />
          <Suspense fallback={null}>
            <Certificates />
            <Process />
            <Profile />
            <Contact mode="studio" />
          </Suspense>
        </>
      )}
    </MainLayout>
  );
}

export default App;
