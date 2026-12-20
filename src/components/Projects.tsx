import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { Reveal } from './Reveal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 bg-[#191426]/65 border-y border-[#A78BFA]/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] mb-3">
                03. Selected Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] text-[#F5F3FF]">
                Ideas Into Reality
              </h2>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#D8B4FE] hover:text-[#F5F3FF] transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>Explore GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <article
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect details for ${project.title}`}
                className="group surface-card h-full rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-[#A78BFA]"
              >
                {/* Visual illustration container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#A78BFA]/12 bg-[#151022]">
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
                    <ProjectArtwork id={project.id} />
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#B7AEC9] mb-3">
                    <span className="font-mono tracking-[0.06em] text-[#D8B4FE]">
                      {project.category}
                    </span>
                    <span className="font-mono tabular-nums text-[#B7AEC9]/75">
                      {project.index}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-[1.32rem] font-semibold leading-snug text-[#F5F3FF] group-hover:text-[#D8B4FE] transition-colors mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-[1.68] text-[#B7AEC9] mb-6 flex-1">
                    {project.description}
                  </p>

                  {/* Unboxed technology list with typographic separators */}
                  <div className="pt-4 border-t border-[#A78BFA]/12 flex items-end justify-between gap-4">
                    <p className="text-xs leading-relaxed text-[#D8B4FE]/85">
                      {project.technologies.join(' · ')}
                    </p>

                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F3FF] group-hover:text-[#D8B4FE] whitespace-nowrap shrink-0 transition-colors">
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0812]/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#191426] border border-[#A78BFA]/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-[#100D19]/80 border border-[#A78BFA]/25 text-[#F5F3FF] hover:text-[#D8B4FE] hover:border-[#D8B4FE]/50 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#A78BFA]/15 bg-[#151022]">
              <ProjectArtwork id={selectedProject.id} />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#D8B4FE] mb-3">
                <span>Project {selectedProject.index}</span>
                <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
                <span>{selectedProject.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#F5F3FF] leading-tight mb-3"
              >
                {selectedProject.title}
              </h3>

              {selectedProject.role && (
                <p className="text-sm font-medium text-[#A78BFA] mb-4">
                  {selectedProject.role}
                </p>
              )}

              <p className="text-[15px] leading-[1.72] text-[#D8D0E6] mb-6">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-3">
                  Key Focus
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#B7AEC9]">
                      <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#A78BFA]/14 mb-6">
                <h4 className="font-mono text-xs tracking-[0.16em] text-[#A78BFA] mb-2">
                  Technologies
                </h4>
                <p className="text-sm text-[#F5F3FF] leading-relaxed">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#B7AEC9]">
                  Repository link not separately listed for this academic project.
                </p>
                {selectedProject.repoUrl ? (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A78BFA] text-[#100D19] text-sm font-semibold hover:bg-[#D8B4FE] transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#211B30] border border-[#A78BFA]/25 text-[#F5F3FF] text-sm font-medium hover:border-[#D8B4FE]/50 transition-colors cursor-pointer"
                  >
                    <span>Close</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
