import React from 'react';
import {
  AnimatedSectionHeading,
  AnimatedText,
  FadeIn,
  FloatingObject,
} from './motion/MotionPrimitives';
import { AboutGeometry3D } from './three/AboutGeometry3D';
import { TopRatedBadge } from './TopRatedBadge';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#F3F0E8] text-[#171717] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Collage Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <AnimatedSectionHeading eyebrow="Background & Methodology" title="About Me" />
              <TopRatedBadge size="sm" />
            </div>

            <AnimatedText
              text="I am Bilal Iqbal — an AI Agent Developer, AI Automation Specialist, and B2B Growth Engineer combining 4+ years of production client delivery with an MSc in Mathematics at Bahauddin Zakariya University."
              className="text-xl sm:text-2xl font-semibold text-[#171717] leading-snug"
              staggerMs={8}
            />

            <FadeIn delay={0.1} className="space-y-4 text-sm sm:text-base text-[#52504A] leading-relaxed">
              <p>
                Across <strong className="text-[#171717] font-bold">50+ freelance platform projects</strong> and{' '}
                <strong className="text-[#171717] font-bold">100+ direct client engagements</strong>, my work focuses on
                replacing fragmented manual outreach and operational bottlenecks with resilient, goal-oriented AI systems
                for SaaS and IT teams.
              </p>
              <p>
                My academic grounding in mathematical modeling, linear algebra, probability, and optimization directly
                informs how I build machine learning models, Ideal Customer Profile (ICP) scoring heuristics, and
                autonomous multi-agent reasoning pipelines.
              </p>
            </FadeIn>

            <FadeIn
              delay={0.18}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#171717]/15"
            >
              <div className="p-4 rounded-2xl bg-white border border-[#171717]/15">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#315CFF]">
                  Agent Architecture
                </p>
                <p className="text-sm font-bold text-[#171717] mt-1">
                  Tool calling, RAG &amp; autonomous research
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#B8C8B0]/40 border border-[#171717]/15">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#171717]">
                  Mathematical Core
                </p>
                <p className="text-sm font-bold text-[#171717] mt-1">
                  MSc Mathematics &amp; statistical ML
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#171717]/15">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FF665A]">
                  Business Focus
                </p>
                <p className="text-sm font-bold text-[#171717] mt-1">
                  Verified B2B pipelines &amp; ROI automation
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right Layered Sage + Coral Editorial Collage with Interactive 3D */}
          <div className="lg:col-span-5 relative">
            <FloatingObject yRange={[-14, 14]}>
              <div className="relative p-3 sm:p-4 rounded-3xl bg-[#B8C8B0]/55 border-2 border-[#171717] editorial-shadow-coral">
                <div className="flex items-center justify-between mb-2.5 px-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#171717]">
                    Fig 01 · Interactive Math Lattice
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF665A] border border-[#171717]" />
                </div>
                <AboutGeometry3D />
              </div>
            </FloatingObject>
          </div>
        </div>
      </div>
    </section>
  );
};
