import React from 'react';
import { ExternalLink, Github, Bot, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { AnimatedSectionHeading, PolaroidReveal } from './motion/MotionPrimitives';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenChatWithPrompt?: (prompt: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onOpenChatWithPrompt,
}) => {
  return (
    <section id="projects" className="py-24 bg-[#F3F0E8] border-t border-[#171717]/12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#171717]/15 mb-12">
          <AnimatedSectionHeading
            eyebrow="Production Deployments & Agents"
            title="Selected Engineering Gallery"
            description="Asymmetric editorial showcase featuring live AI agent platforms, algorithmic ICP qualification engines, and business workflow automations."
          />
          <p className="text-xs font-mono font-semibold text-[#52504A] whitespace-nowrap">
            05 Verified Builds · Interactive Live &amp; AI Inspection
          </p>
        </div>

        {/* Asymmetric Editorial Gallery (7+5 Top Feature Row, 4+4+4 Collage Lower Row) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {projects.map((project, index) => {
            const isHeroFeature = index === 0;
            const isSecondFeature = index === 1;
            const colSpanClass = isHeroFeature
              ? 'lg:col-span-7'
              : isSecondFeature
              ? 'lg:col-span-5'
              : 'lg:col-span-4';

            const tiltDeg =
              index === 0 ? 0 : index === 1 ? 0.6 : index === 2 ? -0.8 : index === 3 ? 0.7 : -0.5;

            const cardBg =
              index === 1
                ? 'bg-[#B8C8B0]/35'
                : index === 3
                ? 'bg-[#EAE5D9]/80'
                : 'bg-white';

            return (
              <PolaroidReveal
                key={project.id}
                tiltDeg={tiltDeg}
                className={`${colSpanClass} flex`}
              >
                <article
                  className={`w-full rounded-3xl ${cardBg} border-2 border-[#171717] editorial-shadow-sm hover:shadow-[6px_6px_0px_#315CFF] transition-shadow duration-300 overflow-hidden flex flex-col justify-between p-5 sm:p-6 group`}
                >
                  <div>
                    {/* Top Metadata Line (Typographic separators — zero pill badges) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#52504A] mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#171717]">NO. {project.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>
                      <span
                        className={`font-bold uppercase tracking-wider ${
                          project.status === 'Live Project'
                            ? 'text-[#315CFF]'
                            : project.status === 'In Development'
                            ? 'text-[#FF665A]'
                            : 'text-[#171717]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Polaroid Image Showcase */}
                    <div
                      className={`rounded-2xl overflow-hidden border border-[#171717]/20 bg-[#171717] mb-5 relative ${
                        isHeroFeature ? 'h-[240px] sm:h-[290px]' : 'h-[190px] sm:h-[210px]'
                      }`}
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#F3F0E8]">
                          <Layers className="w-9 h-9 mb-2 text-[#B8C8B0]" />
                          <p className="text-sm font-bold">{project.title}</p>
                        </div>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#171717] tracking-tight leading-none">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#315CFF] mt-1.5">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-[#52504A] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Deliverables (show 4 on Hero Feature, 2 compact on cards) */}
                    <ul
                      className={`mt-4 grid gap-2 ${
                        isHeroFeature ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {(isHeroFeature ? project.features : project.features.slice(0, 2)).map(
                        (feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-[#171717]/85"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#315CFF] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Footer Tags & Action Triggers */}
                  <div className="mt-6 pt-4 border-t border-[#171717]/15 space-y-4">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-[#52504A]">
                      {project.tags.map((tag, i) => (
                        <React.Fragment key={tag}>
                          <span>{tag}</span>
                          {i < project.tags.length - 1 && (
                            <span aria-hidden="true" className="text-[#171717]/25">
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl bg-[#315CFF] hover:bg-[#171717] text-white font-bold text-xs border border-[#171717] flex items-center gap-1.5 transition-colors"
                        >
                          <span>Open Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <a
                          href="#contact"
                          className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#315CFF] text-[#F3F0E8] font-bold text-xs flex items-center gap-1.5 transition-colors"
                        >
                          <span>Request Similar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-[#F3F0E8] hover:bg-white text-[#171717] border border-[#171717]/25 font-bold text-xs flex items-center gap-1.5 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {onOpenChatWithPrompt && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenChatWithPrompt(
                              `Explain the architecture and impact of ${project.title}`
                            )
                          }
                          className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#171717] hover:text-[#315CFF] border border-[#171717]/20 bg-[#F3F0E8]/60 hover:bg-white flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Bot className="w-3.5 h-3.5 text-[#315CFF]" />
                          <span>Ask AI</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </PolaroidReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
