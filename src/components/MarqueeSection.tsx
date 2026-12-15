import React from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ScrollMarquee } from './motion/MotionPrimitives';

interface MarqueeSectionProps {
  projects: ProjectItem[];
}

const TICKER_ITEMS = [
  'AI AGENTS',
  'MACHINE LEARNING',
  'AUTOMATION',
  'AI SYSTEMS',
  'B2B GROWTH',
  'INTELLIGENT WORKFLOWS',
];

export const MarqueeSection: React.FC<MarqueeSectionProps> = ({ projects }) => {
  const rowA = [...projects, ...projects];

  return (
    <section aria-label="Editorial Ticker and Selected Work Reel" className="relative bg-[#F3F0E8]">
      {/* Signature Torn-Paper Ink Black Horizontal Ticker Band */}
      <div className="relative z-10">
        {/* Top Torn Paper SVG Edge */}
        <svg
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-5 sm:h-7 block text-[#171717] fill-current -mb-px"
        >
          <path d="M0,28 L0,16 L38,10 L76,20 L118,8 L162,18 L208,6 L256,19 L302,11 L348,21 L396,7 L446,17 L492,9 L542,20 L590,6 L638,16 L688,9 L736,21 L784,8 L832,18 L882,5 L930,19 L978,10 L1028,22 L1076,7 L1124,18 L1172,9 L1222,20 L1272,8 L1320,17 L1368,11 L1412,19 L1440,12 L1440,28 Z" />
        </svg>

        {/* Ink Black Scrolling Marquee Body */}
        <div className="bg-[#171717] text-[#F3F0E8] py-5 sm:py-7 overflow-hidden">
          <div className="animate-editorial-ticker items-center">
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className="flex items-center shrink-0">
                {TICKER_ITEMS.map((item, idx) => (
                  <div key={`${dupIndex}-${idx}`} className="flex items-center shrink-0">
                    <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight px-5 sm:px-7 whitespace-nowrap">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        idx % 2 === 0 ? 'bg-[#FF665A]' : 'bg-[#315CFF]'
                      }`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Torn Paper SVG Edge */}
        <svg
          viewBox="0 0 1440 28"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="w-full h-5 sm:h-7 block text-[#171717] fill-current -mt-px"
        >
          <path d="M0,0 L1440,0 L1440,15 L1404,9 L1358,21 L1310,11 L1260,22 L1212,8 L1164,19 L1114,10 L1066,21 L1018,7 L968,18 L920,11 L870,22 L822,9 L774,20 L724,8 L676,18 L626,6 L578,19 L530,9 L480,21 L432,8 L384,19 L334,11 L286,20 L238,9 L190,21 L140,10 L92,19 L44,8 L0,17 Z" />
        </svg>
      </div>

      {/* Preserved Selected Work Strip in Polaroid Editorial Framing */}
      <div className="py-12 border-b border-[#171717]/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#315CFF]">
              Selected Work Reel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#171717] mt-0.5">
              AI Agents, Research Pipelines &amp; Growth Systems
            </h2>
          </div>
          <p className="text-xs font-mono text-[#52504A]">
            Scroll-linked preview across 5 production builds
          </p>
        </div>

        <ScrollMarquee direction="left">
          {rowA.map((project, idx) => (
            <a
              key={`reel-${project.id}-${idx}`}
              href={project.liveUrl || '#projects'}
              target={project.liveUrl ? '_blank' : undefined}
              rel={project.liveUrl ? 'noopener noreferrer' : undefined}
              className="group w-[280px] sm:w-[330px] p-3 pb-4 rounded-2xl bg-white border border-[#171717]/20 hover:border-[#315CFF] editorial-shadow-sm shrink-0 block transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="h-[155px] rounded-xl overflow-hidden bg-[#EAE5D9] border border-[#171717]/10 relative">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                    <Layers className="w-7 h-7 text-[#171717] mb-2" />
                    <p className="text-xs font-bold text-[#171717]">{project.title}</p>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-[#52504A] truncate">
                    {project.number} · {project.status}
                  </p>
                  <h3 className="text-sm font-bold text-[#171717] truncate group-hover:text-[#315CFF] transition-colors">
                    {project.title}
                  </h3>
                </div>
                <ExternalLink className="w-4 h-4 text-[#171717]/50 group-hover:text-[#315CFF] shrink-0" />
              </div>
            </a>
          ))}
        </ScrollMarquee>
      </div>
    </section>
  );
};
