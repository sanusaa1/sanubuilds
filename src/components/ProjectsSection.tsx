import { useState } from 'react';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/studioData';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'Android',
  'Web',
  '3D & Spatial',
  'AI Systems',
];

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-b border-outline-variant bg-background">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
              PROJECTS
            </span>
            <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
              Selected published work.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-container rounded-lg border border-outline-variant w-fit"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`px-3.5 py-1.5 text-xs font-label font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-surface text-on-surface shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {visibleProjects.map((project) => {
            const hasFailed = project.id in failedImages;
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl bg-surface border border-outline-variant overflow-hidden transition-colors duration-150 hover:border-primary"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface-container-low border-b border-outline-variant overflow-hidden">
                    {project.image && !hasFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface-container-low">
                        <FolderKanban
                          className="w-8 h-8 text-on-surface-variant mb-2"
                          aria-hidden="true"
                        />
                        <span className="font-title text-sm font-semibold text-on-surface">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                      <span className="font-semibold text-lime-accent">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.stack}</span>
                    </div>

                    <h3 className="font-title text-xl font-semibold text-on-surface">
                      {project.title}
                    </h3>

                    <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4">
                  <p className="font-body text-xs text-on-surface-variant truncate">
                    {project.outcome}
                  </p>
                  <button
                    type="button"
                    onClick={() => onInspectProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface border border-outline-variant font-label text-xs font-semibold transition-colors duration-150 hover:bg-lime-accent-container hover:text-on-lime-accent-container hover:border-lime-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>Case study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
