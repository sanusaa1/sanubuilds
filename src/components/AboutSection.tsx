import { CAPABILITY_GROUPS } from '../data/studioData';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-outline-variant bg-background">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
              ABOUT THE STUDIO
            </span>
            <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
              Engineering meets spatial craft.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <p className="font-body text-base sm:text-lg leading-relaxed text-on-surface-variant text-pretty">
              Led by Sanu Singh, SANU BUILDS brings together mobile software engineering, web
              architecture, 3D product visualization, and practical AI agents under one independent
              studio. Every engagement focuses on reliable execution, clean interfaces, and
              measurable utility.
            </p>

            {/* Structured Capability Stack (unboxed metadata, hairline dividers) */}
            <div className="flex flex-col gap-4">
              <h3 className="font-title text-base font-semibold text-on-surface">
                Core capabilities &amp; stack
              </h3>

              <div className="divide-y divide-outline-variant border-y border-outline-variant">
                {CAPABILITY_GROUPS.map((group) => (
                  <div
                    key={group.area}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <span className="sm:col-span-4 font-label text-sm font-medium text-on-surface">
                      {group.area}
                    </span>
                    <p className="sm:col-span-8 font-body text-sm text-on-surface-variant">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
