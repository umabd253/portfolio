import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyModal, type ModalTarget } from './components/CaseStudyModal';
import { useFocusFilter } from './hooks/useFocusFilter';
import { usePortfolioData } from './hooks/usePortfolioData';
import type { Project } from './types/project';

export default function App() {
  const { data, loading, error } = usePortfolioData();
  const { activeCategory, selectCategory } = useFocusFilter();
  const [modalTarget, setModalTarget] = useState<ModalTarget | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  const projects = useMemo(() => data?.projects ?? [], [data]);
  const visibleProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [projects, activeCategory]
  );

  const handleOpenShowreel = useCallback(() => {
    if (!data?.showreel) return;
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setModalTarget({ kind: 'showreel', showreel: data.showreel });
  }, [data]);

  const handleSelectProject = useCallback((project: Project, triggerEl: HTMLButtonElement | null) => {
    lastTriggerRef.current = triggerEl;
    setModalTarget({ kind: 'project', project });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalTarget(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (modalTarget?.kind !== 'project' || visibleProjects.length < 2) return;
      const currentIdx = visibleProjects.findIndex((p) => p.id === modalTarget.project.id);
      if (currentIdx === -1) return;
      const delta = direction === 'next' ? 1 : -1;
      const nextIdx = (currentIdx + delta + visibleProjects.length) % visibleProjects.length;
      setModalTarget({ kind: 'project', project: visibleProjects[nextIdx] });
    },
    [modalTarget, visibleProjects]
  );

  return (
    <div className="relative min-h-screen bg-[#0a0a0c] text-[#f4f4f5]">
      {/* Subtle film-grain overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Scroll-linked electric cyan telemetry hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-80 h-[2px] origin-left bg-[#06b6d4]/90 shadow-[0_0_12px_rgba(6,182,212,0.65)]"
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <HeroSection showreel={data?.showreel ?? null} onWatchShowreel={handleOpenShowreel} />

        <WorkSection
          projects={projects}
          loading={loading}
          error={error}
          activeCategory={activeCategory}
          onSelectCategory={selectCategory}
          onSelectProject={handleSelectProject}
        />

        <AboutSection />
      </main>

      <ContactFooter />

      <CaseStudyModal
        target={modalTarget}
        onClose={handleCloseModal}
        onNavigateProject={handleNavigateProject}
        canNavigate={modalTarget?.kind === 'project' && visibleProjects.length > 1}
      />
    </div>
  );
}
