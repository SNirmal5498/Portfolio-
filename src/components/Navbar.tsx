import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, type PageKey } from '../data/portfolioData';
import { PortfolioLogo } from './BrandMark';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface NavbarProps {
  activePage: PageKey;
  isDark: boolean;
  onNavigate: (page: PageKey) => void;
  onContactClick: () => void;
  onToggleTheme: () => void;
}

export function Navbar({
  activePage,
  isDark,
  onNavigate,
  onContactClick,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: PageKey) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const handleLetsTalk = () => {
    setMobileMenuOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1B1E23]/6 bg-[#ECEEEF]/95 backdrop-blur-md transition-colors duration-200 dark:border-white/8 dark:bg-[#121417]/95">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Signature NS Monogram | NIRMAL S */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelectPage('home');
          }}
          className="flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2557D6]"
          aria-label="Nirmal S Home"
        >
          <PortfolioLogo variant="navbar" />
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav aria-label="Primary" className="hidden items-center gap-3.5 lg:flex xl:gap-5">
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item.id);
                }}
                className={`group relative whitespace-nowrap py-1 text-[10px] font-semibold tracking-[0.11em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2557D6] xl:text-[10.5px] xl:tracking-[0.13em] ${
                  isActive
                    ? 'text-[#2557D6] dark:text-[#5B87FF]'
                    : 'text-[#4B515C] hover:text-[#1B1E23] dark:text-[#9CA3AF] dark:hover:text-[#F2F4F7]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#2557D6] dark:bg-[#5B87FF]"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] origin-left scale-x-0 bg-[#1B1E23]/25 transition-transform duration-200 ease-out group-hover:scale-x-100 dark:bg-white/25"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Right Actions (LET'S TALK + Theme Toggle) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={handleLetsTalk}
            className="group hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-[4px] border border-[#2557D6]/40 bg-transparent px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#2557D6] transition-all duration-200 hover:-translate-y-[1px] hover:border-[#2557D6] hover:bg-[#2557D6] hover:text-white hover:shadow-[0_6px_16px_-6px_rgba(37,87,214,0.4)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2557D6] sm:inline-flex dark:border-[#5B87FF]/45 dark:text-[#5B87FF] dark:hover:bg-[#3B6AF0] dark:hover:text-white"
          >
            <span>LET&apos;S TALK</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1B1E23]/12 bg-white/70 text-[#4B515C] transition-all duration-200 hover:scale-105 hover:border-[#2557D6]/50 hover:text-[#2557D6] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2557D6] dark:border-white/15 dark:bg-white/5 dark:text-[#D1D5DB] dark:hover:border-[#5B87FF]/60 dark:hover:text-[#5B87FF]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-[#1B1E23]/12 text-[#1B1E23] transition-colors hover:border-[#2557D6] lg:hidden dark:border-white/15 dark:text-[#F2F4F7]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-[#1B1E23]/10 bg-[#ECEEEF] lg:hidden dark:border-white/10 dark:bg-[#121417]"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-3 px-5 py-4">
              {NAV_LINKS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectPage(item.id);
                    }}
                    className={`py-1.5 text-xs font-semibold tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'text-[#2557D6] dark:text-[#5B87FF]'
                        : 'text-[#4B515C] hover:text-[#1B1E23] dark:text-[#D1D5DB] dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={handleLetsTalk}
                className="group mt-2 inline-flex w-fit cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white transition-colors hover:bg-[#1D46B3]"
              >
                <span>LET&apos;S TALK</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
