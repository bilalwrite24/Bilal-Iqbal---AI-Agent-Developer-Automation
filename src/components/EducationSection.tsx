import React from 'react';
import { GraduationCap, MapPin, Binary, Calculator, Sparkles } from 'lucide-react';
import { EducationItem } from '../data/portfolioData';
import { AnimatedSectionHeading, FadeIn } from './motion/MotionPrimitives';

interface EducationSectionProps {
  education: EducationItem[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education }) => {
  return (
    <section id="education" className="py-24 bg-[#EAE5D9]/65 border-t border-[#171717]/12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="Academic Background"
          title="Education & Mathematical Foundation"
          description="Rigorous mathematical training powering algorithm design, quantitative analysis, autonomous logic, and machine intelligence."
          align="center"
          className="mb-14"
        />

        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-10 border-l-2 border-[#171717]">
          <div className="space-y-6">
            {education.map((item, index) => (
              <FadeIn key={index}>
                <div className="relative rounded-3xl bg-white border-2 border-[#171717] editorial-shadow-sm p-6 sm:p-10">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] sm:-left-[49px] top-9 w-4 h-4 rounded-full bg-[#315CFF] border-2 border-[#171717]"
                  />

                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-[#171717]/12">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#171717] text-[#F3F0E8] shrink-0 flex items-center justify-center">
                        <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-[#B8C8B0]" />
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#171717] tracking-tight">
                          {item.degree}
                        </h3>
                        <p className="text-base sm:text-lg font-bold text-[#315CFF] mt-1">
                          {item.university}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#52504A]">
                          <span className="inline-flex items-center gap-1 font-medium">
                            <MapPin className="w-3.5 h-3.5 text-[#FF665A]" />
                            <span>{item.location}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            Field: <strong className="text-[#171717] font-bold">{item.field}</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="self-start">
                      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#B8C8B0] border border-[#171717] text-[#171717] text-xs font-mono font-bold">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-5">
                    <p className="text-sm sm:text-base text-[#52504A] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#171717]/12">
                      <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 flex items-start gap-3">
                        <Calculator className="w-4 h-4 text-[#315CFF] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-[#171717]">Mathematical Modeling</p>
                          <p className="text-xs text-[#52504A] mt-0.5">
                            Statistical formulations and optimization algorithms
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 flex items-start gap-3">
                        <Binary className="w-4 h-4 text-[#FF665A] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-[#171717]">Algorithmic Logic</p>
                          <p className="text-xs text-[#52504A] mt-0.5">
                            Foundations of LLM reasoning and agent orchestration
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 flex items-start gap-3">
                        <Sparkles className="w-4 h-4 text-[#171717] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-[#171717]">ICP Scoring Heuristics</p>
                          <p className="text-xs text-[#52504A] mt-0.5">
                            Quantitative scoring matrices for prospect qualification
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
