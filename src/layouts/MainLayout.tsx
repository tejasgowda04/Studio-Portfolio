import React from 'react';
import { AmbientBackground } from '../components/AmbientBackground';
import { ScrollProgress } from '../components/ScrollProgress';
import { Navbar } from '../components/Navbar';
import { MobileMenu } from '../components/MobileMenu';
import { Footer } from '../components/Footer';
import { ModeSwitcher } from '../components/ModeSwitcher';
import { ProjectModal } from '../components/ProjectModal';
import { IntroLoader } from '../components/IntroLoader';
import { TechIconSprite } from '../components/TechIconSprite';
import type { ProjectItem, ViewMode } from '../types';

interface MainLayoutProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  selectedProject: ProjectItem | null;
  onCloseModal: () => void;
  ready: boolean;
  onLoaderComplete: () => void;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  mode,
  onModeChange,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  selectedProject,
  onCloseModal,
  ready,
  onLoaderComplete,
  children,
}) => {
  return (
    <>
      <TechIconSprite />
      <IntroLoader mode={mode} onComplete={onLoaderComplete} />
      <AmbientBackground />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />

      <Navbar
        mode={mode}
        menuOpen={menuOpen}
        onToggleMenu={onToggleMenu}
        ready={ready}
      />

      <MobileMenu mode={mode} isOpen={menuOpen} onClose={onCloseMenu} />

      <main id="top">{children}</main>

      <Footer mode={mode} />

      <ProjectModal project={selectedProject} onClose={onCloseModal} />

      <ModeSwitcher mode={mode} onChange={onModeChange} />
    </>
  );
};
