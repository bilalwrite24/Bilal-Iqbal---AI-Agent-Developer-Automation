import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Phone,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Bot,
  GraduationCap,
} from 'lucide-react';
import { TopRatedBadge } from './TopRatedBadge';
import { Magnetic } from './motion/MotionPrimitives';

interface HeroProps {
  personal: {
    fullName: string;
    shortName: string;
    heroSubtitle: string;
    heroDescription: string;
    title: string;
    shortBio: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    instagramUrl: string;
    calendlyUrl: string;
    portraitImage: string;
  };
  stats: Array<{ label: string; value: string; unit: string }>;
  onOpenChat: () => void;
  onOpenEditModal: () => void;
  onOpenAcademy: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  personal,
  stats,
  onOpenChat,
  onOpenEditModal,
  onOpenAcademy,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative pt-28 pb-14 lg:pb-6 bg-[#F3F0E8] text-[#171717] overflow-visible"
    >
      {/* Subtle architectural paper grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(23,23,23,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Oversized Editorial Typographic Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center items-start text-left pb-4 lg:pb-10"
          >
            {/* Preserved Top Rated Freelancer Badge & Verified Stats */}
            <div className="mb-5">
              <TopRatedBadge size="lg" showStats={true} />
            </div>

            {/* Oversized Condensed Editorial Display Headline */}
            <h1 className="font-display text-6xl sm:text-7xl lg:text-[6.1rem] font-extrabold uppercase tracking-tight leading-[0.88] text-[#171717]">
              {personal.fullName}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="h-[3px] w-10 bg-[#FF665A]" aria-hidden="true" />
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#315CFF] tracking-tight">
                {personal.heroSubtitle}
              </h2>
            </div>

            <p className="mt-4 text-base sm:text-lg text-[#3E3C37] max-w-2xl leading-relaxed font-medium">
              {personal.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <Magnetic strength={0.18}>
                <a
                  href="#contact"
                  className="px-7 py-3.5 rounded-xl bg-[#315CFF] hover:bg-[#171717] text-white font-bold text-sm border-2 border-[#171717] editorial-shadow-sm transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={onOpenAcademy}
                className="px-6 py-3.5 rounded-xl bg-[#171717] hover:bg-[#315CFF] text-[#F3F0E8] font-bold text-sm border-2 border-[#171717] transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-[#B8C8B0]" />
                <span>Explore ML Academy</span>
              </button>

              <button
                type="button"
                onClick={onOpenChat}
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-[#EAE5D9] border-2 border-[#171717]/80 text-[#171717] font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <Bot className="w-4 h-4 text-[#315CFF]" />
                <span>Ask AI Assistant</span>
              </button>
            </div>

            {/* Verified Direct Channels */}
            <div className="mt-8 pt-5 border-t border-[#171717]/15 w-full flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#52504A]">
                Direct Channels:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${personal.email}`}
                  title={`Email: ${personal.email}`}
                  aria-label="Email Bilal"
                  className="p-2.5 rounded-lg bg-white hover:bg-[#315CFF] text-[#171717] hover:text-white border border-[#171717]/20 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`WhatsApp: ${personal.phone}`}
                  aria-label="WhatsApp Bilal"
                  className="p-2.5 rounded-lg bg-white hover:bg-[#171717] text-[#171717] hover:text-[#B8C8B0] border border-[#171717]/20 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn Profile"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-white hover:bg-[#315CFF] text-[#171717] hover:text-white border border-[#171717]/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Profile"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-white hover:bg-[#171717] text-[#171717] hover:text-white border border-[#171717]/20 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personal.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram (Editable)"
                  aria-label="Instagram Profile"
                  className="p-2.5 rounded-lg bg-white hover:bg-[#FF665A] text-[#171717] hover:text-white border border-[#171717]/20 transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
              <button
                type="button"
                onClick={onOpenEditModal}
                className="text-xs font-semibold text-[#315CFF] hover:text-[#171717] underline underline-offset-4 sm:ml-auto cursor-pointer"
              >
                Edit links
              </button>
            </div>
          </motion.div>

          {/* Right Cutout Portrait Collage Column with Coral Outline Accent */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-end justify-center relative lg:-mb-12 z-20"
          >
            <div className="relative w-full max-w-[420px]">
              {/* Coral Offset Editorial Backdrop Frame */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 bottom-3 left-3 rounded-3xl bg-[#FF665A] border-2 border-[#171717]"
              />

              {/* Sage Green & Warm Ivory Portrait Card */}
              <div className="relative rounded-3xl bg-[#EAE5D9] border-2 border-[#171717] min-h-[390px] sm:min-h-[450px] flex items-end justify-center overflow-hidden shadow-xl">
                {/* Architectural dot pattern */}
                <div
                  className="absolute inset-0 opacity-25 pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(#171717 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />

                {/* Top-left floating editorial annotation */}
                <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-white border border-[#171717] editorial-shadow-sm text-[11px] font-mono font-bold text-[#171717]">
                  MSc Mathematics · BZU
                </div>

                {/* Top-right Coral index pin */}
                <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-[#315CFF] border border-[#171717] flex items-center justify-center text-[11px] font-mono font-bold text-white">
                  AI
                </div>

                {/* Actual Verified Bilal Portrait Cutout */}
                <motion.img
                  src={personal.portraitImage}
                  alt={personal.fullName}
                  referrerPolicy="no-referrer"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 w-full h-[380px] sm:h-[440px] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(23,23,23,0.32)] select-none"
                />

                {/* Bottom Ink Caption Bar */}
                <div className="absolute bottom-3 left-3 right-3 z-20 px-4 py-2 rounded-xl bg-[#171717] text-[#F3F0E8] flex items-center justify-between text-xs">
                  <span className="font-bold tracking-tight">{personal.fullName}</span>
                  <span className="font-mono text-[11px] text-[#B8C8B0]">
                    AI Agents · Automation
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Editorial Stats Row Below Hero Split */}
        <div className="mt-10 lg:mt-16 pb-6 pt-8 border-t border-[#171717]/15 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 relative z-10">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-[#171717]/15 hover:border-[#315CFF] transition-colors"
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#171717] tabular-nums leading-none">
                  {stat.value}
                </span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#315CFF]">
                  {stat.unit}
                </span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#52504A]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
