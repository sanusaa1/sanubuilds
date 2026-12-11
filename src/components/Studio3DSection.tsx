import { useState } from 'react';
import { Expand, Box } from 'lucide-react';
import { STUDIO_3D_ITEMS, type Studio3DItem } from '../data/studioData';

interface Studio3DSectionProps {
  onInspect3D: (item: Studio3DItem) => void;
}

export function Studio3DSection({ onInspect3D }: Studio3DSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="studio-3d" className="border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
            3D STUDIO
          </span>
          <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
            3D Animation &amp; Product Modeling.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {STUDIO_3D_ITEMS.map((item) => {
            const hasFailed = item.id in failedImages;
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-2xl bg-surface-container-low border border-outline-variant overflow-hidden transition-colors duration-150 hover:border-primary"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface border-b border-outline-variant overflow-hidden relative">
                    {!hasFailed ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface-container">
                        <Box className="w-8 h-8 text-on-surface-variant mb-2" aria-hidden="true" />
                        <span className="font-title text-sm font-semibold text-on-surface">
                          {item.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                      <span className="font-semibold text-lime-accent">{item.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.renderer}</span>
                    </div>

                    <h3 className="font-title text-xl font-semibold text-on-surface">
                      {item.title}
                    </h3>

                    <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                    {item.durationOrSpec}
                  </span>

                  <button
                    type="button"
                    onClick={() => onInspect3D(item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface text-on-surface border border-outline-variant font-label text-xs font-semibold transition-colors duration-150 hover:bg-primary hover:text-on-primary hover:border-primary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Inspect render</span>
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
