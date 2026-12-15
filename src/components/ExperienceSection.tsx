import React from 'react';
import { Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { ExperienceItem } from '../data/portfolioData';
import { AnimatedSectionHeading, FadeIn } from './motion/MotionPrimitives';

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences }) => {
  return (
    <section id="experience" className="py-24 bg-[#F3F0E8] border-t border-[#171717]/12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="Professional Track Record"
          title="Work History & Industry Timeline"
          description="Over 4+ years delivering 100+ direct client engagements and 50+ freelance platform projects in AI automation, B2B lead generation, and digital growth."
          align="center"
          className="mb-16"
        />

        {/* Editorial Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-10 border-l-2 border-[#171717]">
          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const markerColor =
                index === 0
                  ? 'bg-[#315CFF]'
                  : index === 1
                  ? 'bg-[#FF665A]'
                  : 'bg-[#B8C8B0]';
              return (
                <FadeIn key={index} delay={index * 0.08}>
                  <div className="relative rounded-2xl bg-white border border-[#171717]/20 hover:border-[#171717] editorial-shadow-sm p-6 sm:p-8 transition-all">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full border-2 border-[#171717] ${markerColor}`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#171717]/12">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#171717] tracking-tight">
                          {exp.company}
                        </h3>
                        <p className="text-sm font-bold text-[#315CFF] mt-0.5">{exp.role}</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#52504A]">
                        <Calendar className="w-3.5 h-3.5 text-[#FF665A]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div className="mt-4 text-xs sm:text-sm text-[#171717]">
                      <span className="text-[#52504A] font-semibold">Core Focus: </span>
                      <span className="font-medium">{exp.focus}</span>
                    </div>

                    <p className="mt-3 text-sm text-[#52504A] leading-relaxed">{exp.description}</p>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {exp.highlights.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#171717]">
                          <CheckCircle2 className="w-4 h-4 text-[#315CFF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#171717]/12 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#52504A]">
                      {exp.skills.map((skill, i) => (
                        <React.Fragment key={i}>
                          <span>{skill}</span>
                          {i < exp.skills.length - 1 && (
                            <span aria-hidden="true" className="text-[#171717]/25">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>

        <FadeIn
          delay={0.14}
          className="mt-14 max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#B8C8B0]/40 border-2 border-[#171717] editorial-shadow-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h4 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
              Looking for an experienced AI Automation Specialist?
            </h4>
            <p className="text-xs sm:text-sm text-[#171717]/80 mt-1">
              4+ years building bespoke automations, scrapers, and autonomous agents for international clients.
            </p>
          </div>
          <a
            href="#contact"
            className="px-5 py-3 rounded-xl bg-[#315CFF] hover:bg-[#171717] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shrink-0 border border-[#171717] transition-all"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
