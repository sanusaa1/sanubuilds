import { ArrowUpRight, Bot, Box, Film, Globe, Smartphone } from 'lucide-react';
import { SERVICES, type ServiceItem, type ServiceOption } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

const ICON_MAP: Record<ServiceItem['icon'], typeof Smartphone> = {
  smartphone: Smartphone,
  globe: Globe,
  film: Film,
  box: Box,
  bot: Bot,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-xs font-semibold tracking-wider text-lime-accent">
            SERVICES
          </span>
          <h2 className="font-headline text-3xl md:text-[40px] md:leading-[1.15] font-semibold tracking-tight text-on-surface text-balance">
            Focused disciplines for modern digital products.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                className="h-full flex flex-col justify-between gap-6 p-6 rounded-2xl bg-surface border border-outline-variant transition-colors duration-150 hover:border-primary"
              >
                <div className="flex flex-col gap-3">
                  <IconComponent className="w-7 h-7 text-on-surface" aria-hidden="true" />
                  <h3 className="font-title text-xl font-semibold text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span className="font-label text-xs text-on-surface-variant truncate">
                    {service.deliverables}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1 font-label text-sm font-semibold text-on-surface hover:text-lime-accent transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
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
