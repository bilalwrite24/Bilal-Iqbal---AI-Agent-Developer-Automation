import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EditorialService } from '../data/portfolioData';
import { AnimatedSectionHeading, StaggeredList, StaggeredItem } from './motion/MotionPrimitives';

interface ServicesSectionProps {
  services: EditorialService[];
  onSelectService?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
}) => {
  return (
    <section id="services" className="py-24 bg-[#171717] text-[#F3F0E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <AnimatedSectionHeading
            eyebrow="Capabilities & Deliverables"
            title="Engineering Services Built for Measurable Leverage"
            description="From custom autonomous AI agents and workflow automation pipelines to mathematical machine learning applications and B2B lead engines."
            darkSurface={true}
          />
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#315CFF] hover:bg-[#FF665A] text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Explore Pricing &amp; Scenarios</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <StaggeredList className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <StaggeredItem key={service.number}>
              <div
                className={`h-full p-7 rounded-2xl border transition-all duration-200 flex flex-col justify-between group ${
                  idx === 0
                    ? 'bg-[#F3F0E8] text-[#171717] border-[#F3F0E8]'
                    : 'bg-[#21201E] text-[#F3F0E8] border-white/15 hover:border-[#315CFF]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`font-display text-3xl font-extrabold tabular-nums ${
                        idx === 0 ? 'text-[#315CFF]' : 'text-[#FF665A]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(service.title)}
                      aria-label={`Inquire about ${service.title}`}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                        idx === 0
                          ? 'border-[#171717]/20 bg-white text-[#171717] group-hover:bg-[#315CFF] group-hover:text-white'
                          : 'border-white/20 bg-[#171717] text-[#F3F0E8] group-hover:bg-[#315CFF] group-hover:border-[#315CFF]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                    {service.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      idx === 0 ? 'text-[#52504A]' : 'text-[#D8D3C8]'
                    }`}
                  >
                    {service.summary}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t text-xs font-mono flex flex-wrap items-center gap-x-2 gap-y-1 ${
                    idx === 0
                      ? 'border-[#171717]/15 text-[#52504A]'
                      : 'border-white/15 text-[#B8C8B0]'
                  }`}
                >
                  {service.capabilities.map((cap, i) => (
                    <React.Fragment key={cap}>
                      <span>{cap}</span>
                      {i < service.capabilities.length - 1 && (
                        <span aria-hidden="true" className="opacity-35">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </StaggeredItem>
          ))}
        </StaggeredList>
      </div>
    </section>
  );
};
