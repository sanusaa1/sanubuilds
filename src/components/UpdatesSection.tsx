import { ArrowUpRight } from 'lucide-react';
import { STUDIO_UPDATES, type StudioUpdateItem } from '../data/studioData';

interface UpdatesSectionProps {
  onReadUpdate: (update: StudioUpdateItem) => void;
}

export function UpdatesSection({ onReadUpdate }: UpdatesSectionProps) {
  return (
    <section id="updates" className="border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
            UPDATES
          </span>
          <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
            Studio notes &amp; releases.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {STUDIO_UPDATES.map((update) => (
            <article
              key={update.id}
              className="flex flex-col justify-between gap-6 p-6 rounded-2xl bg-surface-container-low border border-outline-variant transition-colors duration-150 hover:border-primary"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 font-label text-xs text-on-surface-variant">
                  <time dateTime={update.date} className="font-mono tabular-nums">
                    {update.date}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-lime-accent">{update.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{update.readTime}</span>
                </div>

                <h3 className="font-title text-xl font-semibold text-on-surface text-balance">
                  {update.title}
                </h3>

                <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                  {update.summary}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onReadUpdate(update)}
                  className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:text-lime-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  <span>Read dispatch</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
