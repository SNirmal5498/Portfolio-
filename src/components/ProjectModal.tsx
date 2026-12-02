import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  selectedProject: ProjectItem | null;
  showAllProjects: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onContactClick: () => void;
  onClose: () => void;
}

type CategoryFilter = 'All' | 'Full Stack' | 'AI & ML';

export function ProjectModal({
  selectedProject,
  showAllProjects,
  onSelectProject,
  onContactClick,
  onClose,
}: ProjectModalProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const isOpen = Boolean(selectedProject) || showAllProjects;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  const filteredProjects =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === filter);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject ? selectedProject.title : 'All Projects'}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-[860px] overflow-y-auto rounded-[10px] border border-[#1B1E23]/12 bg-[#F7F8FA] shadow-2xl dark:border-white/12 dark:bg-[#191C21]"
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#1B1E23]/8 bg-[#F7F8FA]/95 px-6 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-[#191C21]/95">
              <div>
                <p className="font-display text-[10.5px] font-bold tracking-[0.16em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
                  {selectedProject ? selectedProject.category : 'PROJECT ARCHIVE'}
                </p>
                <h3 className="font-display mt-0.5 text-[18px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                  {selectedProject ? selectedProject.title : 'All Featured Projects'}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1B1E23]/12 text-[#4B515C] transition-colors hover:border-[#2557D6] hover:text-[#2557D6] dark:border-white/15 dark:text-[#D1D5DB] dark:hover:border-[#5B87FF] dark:hover:text-[#5B87FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Single Project Detail View */}
            {selectedProject ? (
              <div className="p-6">
                <div
                  className={`aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#1B1E23]/8 dark:border-white/10 ${
                    selectedProject.darkSurface ? 'bg-[#16181D]' : 'bg-[#E9ECEF] dark:bg-[#282D36]'
                  }`}
                >
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <h4 className="font-display text-[15px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                      {selectedProject.subtitle}
                    </h4>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#5C626D] dark:text-[#9CA3AF]">
                      {selectedProject.overview}
                    </p>

                    <h5 className="font-display mt-5 text-[11px] font-bold tracking-[0.14em] text-[#4B515C] uppercase dark:text-[#B4BCC8]">
                      KEY ENGINEERING HIGHLIGHTS
                    </h5>
                    <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2557D6] dark:bg-[#5B87FF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-6 border-t border-[#1B1E23]/8 pt-5 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-6 dark:border-white/10">
                    <div>
                      <h5 className="font-display text-[11px] font-bold tracking-[0.14em] text-[#4B515C] uppercase dark:text-[#B4BCC8]">
                        STACK &amp; FOCUS
                      </h5>
                      <p className="mt-2 text-[13px] leading-[1.7] text-[#5C626D] dark:text-[#9CA3AF]">
                        {selectedProject.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {selectedProject.githubUrl ? (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#2557D6] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>VIEW ON GITHUB</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-[4px] border border-[#1B1E23]/12 bg-[#E9ECEF] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase dark:border-white/10 dark:bg-[#242830] dark:text-[#9CA3AF]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Repository Coming Soon</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={onContactClick}
                        className="inline-flex cursor-pointer items-center justify-center rounded-[4px] border border-[#1B1E23]/15 px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#2D3139] uppercase transition-colors hover:border-[#2557D6] hover:text-[#2557D6] dark:border-white/15 dark:text-[#E5E7EB] dark:hover:border-[#5B87FF] dark:hover:text-[#5B87FF]"
                      >
                        DISCUSS THIS PROJECT
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* All Projects Directory View with Interactive Category Tabs */
              <div className="p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                  <div
                    className="inline-flex items-center gap-1 rounded-[6px] bg-[#E6E9EE] p-1 dark:bg-[#242830]"
                    role="tablist"
                    aria-label="Filter projects by domain"
                  >
                    {(['All', 'Full Stack', 'AI & ML'] as CategoryFilter[]).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={filter === tab}
                        onClick={() => setFilter(tab)}
                        className={`cursor-pointer rounded-[4px] px-3.5 py-1.5 text-[11.5px] font-semibold transition-colors ${
                          filter === tab
                            ? 'bg-white text-[#1B1E23] shadow-xs dark:bg-[#15181C] dark:text-[#F2F4F7]'
                            : 'text-[#5C626D] hover:text-[#1B1E23] dark:text-[#9CA3AF] dark:hover:text-[#F2F4F7]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <a
                    href="https://github.com/SNirmal5498"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#2557D6] hover:underline dark:text-[#5B87FF]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Explore GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {filteredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group flex cursor-pointer flex-col overflow-hidden rounded-[8px] border border-[#1B1E23]/10 bg-white text-left transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/45 hover:shadow-[0_12px_26px_-12px_rgba(27,30,35,0.14)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#1B1E23]/8 bg-[#E9ECEF] dark:border-white/8 dark:bg-[#282D36]">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-[13px] font-bold tracking-[0.06em] text-[#1B1E23] group-hover:text-[#2557D6] dark:text-[#F2F4F7] dark:group-hover:text-[#5B87FF]">
                          {project.title}
                        </h4>
                        <p className="mt-1 text-[12px] text-[#5C626D] dark:text-[#9CA3AF]">
                          {project.subtitle}
                        </p>
                        <p className="mt-2 text-[11px] text-[#7C838F] dark:text-[#868E9B]">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
