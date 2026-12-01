import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CertificateModal } from './components/CertificateModal';
import { ContactSection } from './components/ContactSection';
import { FeaturedWorkSection } from './components/FeaturedWorkSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { EASE_OUT_EXPO } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { StatsStrip } from './components/StatsStrip';
import { WhatIDoSection } from './components/WhatIDoSection';
import { AboutPage } from './components/pages/AboutPage';
import { AchievementsPage } from './components/pages/AchievementsPage';
import { CertificationsPage } from './components/pages/CertificationsPage';
import { InsightsPage } from './components/pages/InsightsPage';
import { ProcessPage } from './components/pages/ProcessPage';
import { SkillsPage } from './components/pages/SkillsPage';
import { WorkPage } from './components/pages/WorkPage';
import {
  type CredentialItem,
  type PageKey,
  type ProjectItem,
} from './data/portfolioData';

const VALID_PAGES: PageKey[] = [
  'home',
  'work',
  'about',
  'skills',
  'achievements',
  'certifications',
  'process',
  'insights',
];

function parsePageFromHash(): PageKey {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageKey;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activePage, setActivePage] = useState<PageKey>(() => parsePageFromHash());
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isInitialLoading) return;
    const timer = window.setTimeout(() => {
      setIsInitialLoading(false);
    }, 620);
    return () => window.clearTimeout(timer);
  }, [isInitialLoading]);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Listen to browser Back / Forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'contact') {
        setActivePage('home');
        window.setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
        return;
      }
      if (VALID_PAGES.includes(hash as PageKey)) {
        setActivePage(hash as PageKey);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageKey) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleContactClick = useCallback(() => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', '#contact');
      window.setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.history.pushState(null, '', '#contact');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activePage]);

  const handleCloseProjectModal = () => {
    setSelectedProject(null);
    setShowAllProjects(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#ECEEEF] text-[#1B1E23] transition-colors duration-200 dark:bg-[#121417] dark:text-[#F2F4F7]">
        <PageLoader visible={isInitialLoading} />

        <Navbar
          activePage={activePage}
          isDark={isDark}
          onNavigate={handleNavigate}
          onContactClick={handleContactClick}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={activePage === 'home' ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: activePage === 'home' ? 0 : -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              {activePage === 'home' && (
                <>
                  <HeroSection onNavigate={handleNavigate} onContactClick={handleContactClick} />

                  <FeaturedWorkSection
                    onSelectProject={(project) => {
                      setShowAllProjects(false);
                      setSelectedProject(project);
                    }}
                    onViewAllProjects={() => handleNavigate('work')}
                  />

                  <WhatIDoSection />

                  <HighlightsSection />

                  <ProcessSection />

                  <StatsStrip />

                  <ContactSection />
                </>
              )}

              {activePage === 'work' && (
                <WorkPage
                  onSelectProject={(project) => {
                    setShowAllProjects(false);
                    setSelectedProject(project);
                  }}
                  onContactClick={handleContactClick}
                />
              )}

              {activePage === 'about' && (
                <AboutPage onNavigate={handleNavigate} onContactClick={handleContactClick} />
              )}

              {activePage === 'skills' && <SkillsPage onNavigate={handleNavigate} />}

              {activePage === 'achievements' && (
                <AchievementsPage
                  onViewCredential={setSelectedCredential}
                  onNavigate={handleNavigate}
                />
              )}

              {activePage === 'certifications' && (
                <CertificationsPage
                  onViewCredential={setSelectedCredential}
                  onNavigate={handleNavigate}
                />
              )}

              {activePage === 'process' && <ProcessPage onContactClick={handleContactClick} />}

              {activePage === 'insights' && <InsightsPage onContactClick={handleContactClick} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onContactClick={handleContactClick} />

        <ProjectModal
          selectedProject={selectedProject}
          showAllProjects={showAllProjects}
          onSelectProject={(project) => {
            setShowAllProjects(false);
            setSelectedProject(project);
          }}
          onContactClick={() => {
            handleCloseProjectModal();
            handleContactClick();
          }}
          onClose={handleCloseProjectModal}
        />

        <CertificateModal
          credential={selectedCredential}
          onClose={() => setSelectedCredential(null)}
        />
      </div>
    </MotionConfig>
  );
}
