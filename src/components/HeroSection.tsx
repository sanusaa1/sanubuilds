import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { HERO_MEDIA, STUDIO_METRICS } from '../data/studioData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="bg-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <p className="font-label text-xs font-medium tracking-wide text-lime-accent">
              Creative Technology Studio · Independent Practice
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[1.08] font-bold tracking-tight text-on-surface text-balance">
              Software, 3D visuals, and AI systems built with clarity.
            </h1>

            <p className="font-body text-base sm:text-lg leading-relaxed text-on-surface-variant max-w-prose text-pretty">
              SANU BUILDS partners with founders and teams to design and engineer Android
              applications, modern websites, 3D product animations, and custom AI automation
              workflows.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-accent focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-surface text-on-surface border border-outline-variant font-label text-sm font-semibold transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                Explore services
              </a>
            </div>
          </div>

          {/* Right Studio Visual Frame */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-low min-h-[280px] lg:min-h-[380px] relative">
              {!imageError ? (
                <img
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-surface-container-low">
                  <Layers className="w-10 h-10 text-on-surface-variant mb-3" aria-hidden="true" />
                  <p className="font-title text-base font-semibold text-on-surface">
                    SANU BUILDS Studio Practice
                  </p>
                  <p className="font-body text-sm text-on-surface-variant mt-1">
                    Software · 3D Motion · AI Workflows
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Summary Strip Below Split */}
        <div className="mt-12 pt-8 border-t border-outline-variant grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-mono text-2xl sm:text-3xl font-normal text-on-surface tabular-nums">
                {metric.value}
              </span>
              <span className="font-title text-sm font-semibold text-on-surface">
                {metric.label}
              </span>
              <span className="font-body text-xs text-on-surface-variant">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
