import React, { useState } from 'react';
import {
  Bot,
  Cpu,
  Target,
  Globe,
  Terminal,
  Workflow,
  Database,
  Sparkles,
} from 'lucide-react';
import { INITIAL_PORTFOLIO_CONFIG } from '../data/portfolioData';
import { AnimatedSectionHeading, StaggeredList, StaggeredItem } from './motion/MotionPrimitives';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Workflow,
  Cpu,
  Sparkles,
  Terminal,
  Globe,
  Database,
  Target,
};

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'AI & ML' | 'Engineering & APIs' | 'Automation & Growth'>('all');

  const skillsList = INITIAL_PORTFOLIO_CONFIG.skills;
  const filteredSkills =
    activeTab === 'all' ? skillsList : skillsList.filter((s) => s.category === activeTab);

  const tabs = [
    { id: 'all' as const, label: `All Capabilities (${skillsList.length})` },
    { id: 'AI & ML' as const, label: 'AI & ML' },
    { id: 'Engineering & APIs' as const, label: 'Engineering & APIs' },
    { id: 'Automation & Growth' as const, label: 'Automation & Growth' },
  ];

  return (
    <section id="skills" className="py-24 bg-[#EAE5D9]/65 border-t border-[#171717]/12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#171717]/15">
          <AnimatedSectionHeading
            eyebrow="Technical Capabilities"
            title="Core Engineering & AI Stack"
            description="Delivering end-to-end production systems across autonomous AI agents, mathematical machine learning, full-stack web engineering, and B2B growth automation."
          />

          {/* Editorial Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-white border border-[#171717]/20 self-start lg:self-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#171717] text-[#F3F0E8]'
                    : 'text-[#52504A] hover:text-[#171717] hover:bg-[#F3F0E8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8-Category Editorial Skills Grid (no invented proficiency bars) */}
        <StaggeredList className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = ICON_MAP[skill.icon] || Bot;
            const accentCycle =
              idx % 3 === 0
                ? 'bg-[#315CFF] text-white'
                : idx % 3 === 1
                ? 'bg-[#FF665A] text-white'
                : 'bg-[#B8C8B0] text-[#171717]';

            return (
              <StaggeredItem key={skill.id}>
                <div className="h-full p-6 rounded-2xl bg-white border border-[#171717]/20 hover:border-[#171717] hover:shadow-[4px_4px_0px_#171717] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-5">
                      <div
                        className={`w-11 h-11 rounded-xl border border-[#171717] flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 ${accentCycle}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#52504A]">
                        {skill.highlight}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold uppercase text-[#171717] group-hover:text-[#315CFF] transition-colors leading-tight">
                      {skill.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-[#52504A] leading-relaxed">
                      {skill.desc}
                    </p>

                    <p className="mt-3 text-[11px] font-medium text-[#171717]/70 italic">
                      {skill.context}
                    </p>
                  </div>

                  {/* Clean inline metadata stack */}
                  <div className="mt-5 pt-4 border-t border-[#171717]/12 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[#171717]/80">
                    {skill.techStack.map((tech, i) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {i < skill.techStack.length - 1 && (
                          <span aria-hidden="true" className="text-[#171717]/30">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </StaggeredItem>
            );
          })}
        </StaggeredList>
      </div>
    </section>
  );
};
