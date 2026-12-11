import { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { AI_FEATURE_MEDIA, AI_SOLUTIONS, type ServiceOption } from '../data/studioData';

interface AISolutionsSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

export function AISolutionsSection({ onSelectService }: AISolutionsSectionProps) {
  const [selectedId, setSelectedId] = useState(AI_SOLUTIONS[0].id);
  const [imageError, setImageError] = useState(false);

  const activeSolution =
    AI_SOLUTIONS.find((solution) => solution.id === selectedId) ?? AI_SOLUTIONS[0];

  return (
    <section id="ai-solutions" className="border-b border-outline-variant bg-background">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
            AI SOLUTIONS
          </span>
          <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
            AI Agents &amp; Workflow Automation.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Pipeline Selector + Architecture Image */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-outline-variant bg-surface aspect-[4/3]">
              {!imageError ? (
                <img
                  src={AI_FEATURE_MEDIA.image}
                  alt={AI_FEATURE_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface-container-low">
                  <Cpu className="w-8 h-8 text-on-surface-variant mb-2" aria-hidden="true" />
                  <span className="font-title text-sm font-semibold text-on-surface">
                    Structured Agent Architecture
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2" role="tablist" aria-label="AI automation architectures">
              {AI_SOLUTIONS.map((solution) => {
                const isActive = solution.id === activeSolution.id;
                return (
                  <button
                    key={solution.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(solution.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-surface border-primary text-on-surface'
                        : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-sm font-semibold text-on-surface">
                        {solution.title}
                      </span>
                      <span className="font-mono text-xs text-lime-accent whitespace-nowrap shrink-0">
                        {solution.latencyTarget}
                      </span>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant mt-1">
                      {solution.domain}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Workflow Breakdown */}
          <div className="lg:col-span-7 rounded-2xl bg-surface border border-outline-variant p-6 md:p-8 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                  <span className="font-semibold text-lime-accent">{activeSolution.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeSolution.latencyTarget}</span>
                </div>
                <h3 className="font-title text-2xl font-semibold text-on-surface">
                  {activeSolution.title}
                </h3>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                  {activeSolution.summary}
                </p>
              </div>

              <div className="divide-y divide-outline-variant border-y border-outline-variant">
                {activeSolution.steps.map((node) => (
                  <div
                    key={node.step}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-lime-accent tabular-nums">
                        {node.step}.
                      </span>
                      <span className="font-title text-sm font-semibold text-on-surface">
                        {node.label}
                      </span>
                    </div>
                    <p className="sm:col-span-8 font-body text-sm text-on-surface-variant leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="font-body text-xs text-on-surface-variant">
                Built with deterministic validation and human review checkpoints.
              </span>
              <button
                type="button"
                onClick={() => onSelectService('AI Agents & Automation')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-sm font-semibold transition-colors duration-150 hover:bg-primary-container whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent focus-visible:ring-offset-2"
              >
                <span>Scope an AI workflow</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
