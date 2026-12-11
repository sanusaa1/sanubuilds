import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectItem, ServiceOption, Studio3DItem, StudioUpdateItem } from '../data/studioData';

export type ModalPayload =
  | { kind: 'project'; data: ProjectItem }
  | { kind: 'studio3d'; data: Studio3DItem }
  | { kind: 'update'; data: StudioUpdateItem }
  | null;

interface DetailModalProps {
  payload: ModalPayload;
  onClose: () => void;
  onInquireService: (service: ServiceOption) => void;
}

export function DetailModal({ payload, onClose, onInquireService }: DetailModalProps) {
  useEffect(() => {
    if (!payload) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-outline-variant shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-surface border-b border-outline-variant">
          <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
            {payload.kind === 'project'
              ? 'PROJECT CASE STUDY'
              : payload.kind === 'studio3d'
              ? '3D STUDIO SPECIFICATION'
              : 'STUDIO DISPATCH'}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 flex flex-col gap-6">
          {payload.kind === 'project' && (
            <>
              {payload.data.image && (
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low">
                  <img
                    src={payload.data.image}
                    alt={payload.data.imageAlt || payload.data.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                  <span className="font-semibold text-lime-accent">{payload.data.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{payload.data.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{payload.data.stack}</span>
                </div>
                <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
                  {payload.data.title}
                </h3>
              </div>

              <p className="font-body text-base leading-relaxed text-on-surface-variant">
                {payload.data.summary}
              </p>

              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                <span className="font-label text-xs font-semibold text-on-surface block mb-1">
                  Measured Outcome
                </span>
                <p className="font-body text-sm text-on-surface-variant">{payload.data.outcome}</p>
              </div>

              <div className="flex flex-col gap-2">
                <h4 className="font-title text-sm font-semibold text-on-surface">
                  Key Deliverables
                </h4>
                <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                  {payload.data.deliverables.map((item) => (
                    <li key={item} className="py-2.5 font-body text-sm text-on-surface-variant">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const target = payload.data.serviceTarget;
                    onClose();
                    onInquireService(target);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-container transition-colors"
                >
                  <span>Request a similar build</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {payload.kind === 'studio3d' && (
            <>
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low">
                <img
                  src={payload.data.image}
                  alt={payload.data.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                  <span className="font-semibold text-lime-accent">{payload.data.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{payload.data.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{payload.data.renderer}</span>
                </div>
                <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface">
                  {payload.data.title}
                </h3>
              </div>

              <p className="font-body text-base leading-relaxed text-on-surface-variant">
                {payload.data.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                  <span className="font-label text-xs font-semibold text-on-surface block mb-1">
                    Technical Spec
                  </span>
                  <p className="font-mono text-xs text-on-surface-variant tabular-nums">
                    {payload.data.durationOrSpec}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                  <span className="font-label text-xs font-semibold text-on-surface block mb-1">
                    Lighting &amp; Rig
                  </span>
                  <p className="font-body text-xs text-on-surface-variant">
                    {payload.data.lightingNotes}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h4 className="font-title text-sm font-semibold text-on-surface">
                  Production Deliverables
                </h4>
                <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                  {payload.data.deliverables.map((item) => (
                    <li key={item} className="py-2.5 font-body text-sm text-on-surface-variant">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const target = payload.data.discipline;
                    onClose();
                    onInquireService(target);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-container transition-colors"
                >
                  <span>Commission 3D work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {payload.kind === 'update' && (
            <>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                  <time dateTime={payload.data.date} className="font-mono tabular-nums">
                    {payload.data.date}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-lime-accent">{payload.data.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{payload.data.readTime}</span>
                </div>
                <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface text-balance">
                  {payload.data.title}
                </h3>
              </div>

              <div className="flex flex-col gap-4 border-t border-outline-variant pt-5">
                {payload.data.body.map((paragraph, index) => (
                  <p key={index} className="font-body text-base leading-relaxed text-on-surface-variant">
                    {paragraph}
                  </p>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
