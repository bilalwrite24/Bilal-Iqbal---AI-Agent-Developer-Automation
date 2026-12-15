import React from 'react';
import {
  ArrowUp,
  Bot,
  Github,
  Linkedin,
  Mail,
  Phone,
  Instagram,
} from 'lucide-react';
import { TopRatedBadge } from './TopRatedBadge';

interface FooterProps {
  personal: {
    fullName: string;
    title: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    instagramUrl: string;
    calendlyUrl: string;
  };
  onOpenEditModal: () => void;
  onOpenChat: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  personal,
  onOpenEditModal,
  onOpenChat,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171717] text-[#F3F0E8] border-t border-white/15 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F3F0E8] text-[#171717] flex items-center justify-center font-display font-extrabold text-lg">
                BI
              </div>
              <div>
                <h3 className="font-display font-extrabold text-white text-2xl uppercase tracking-tight">
                  {personal.fullName}
                </h3>
                <p className="text-xs text-[#B8C8B0] font-semibold">
                  AI Agent Developer &amp; B2B Specialist
                </p>
              </div>
            </div>

            <div>
              <TopRatedBadge size="sm" />
            </div>

            <p className="text-xs sm:text-sm text-[#D8D3C8] max-w-sm leading-relaxed">
              Empowering global founders and businesses with autonomous AI agents, automated prospect research, and mathematically grounded ML systems.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#242321] hover:bg-[#315CFF] text-[#F3F0E8] border border-white/15 transition-colors"
                title="GitHub"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#242321] hover:bg-[#315CFF] text-[#F3F0E8] border border-white/15 transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2 rounded-lg bg-[#242321] hover:bg-[#315CFF] text-[#F3F0E8] border border-white/15 transition-colors"
                title="Email"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#242321] hover:bg-[#B8C8B0] text-[#F3F0E8] hover:text-[#171717] border border-white/15 transition-colors"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={personal.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#242321] hover:bg-[#FF665A] text-[#F3F0E8] border border-white/15 transition-colors"
                title="Instagram (Editable)"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B8C8B0] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D8D3C8]">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#ml-academy" className="text-[#FF665A] hover:text-white transition-colors font-bold">MATH 461 ML Academy</a></li>
              <li><a href="#education" className="hover:text-white transition-colors">Education</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing &amp; Scenarios</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Featured Projects Links */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B8C8B0] mb-4">
              Key Projects
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#D8D3C8]">
              <li>
                <a
                  href="https://practical-ai-lead-finder.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF665A] transition-colors flex items-center gap-1.5"
                >
                  <span>Practical AI Lead Finder</span>
                  <span className="text-[10px] font-mono text-[#B8C8B0] font-bold">LIVE</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bilalwrite24/Ai-lead"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF665A] transition-colors"
                >
                  GitHub: Ai-lead
                </a>
              </li>
              <li><span className="text-[#D8D3C8]/65">PropelMatch AI Agent</span></li>
              <li><span className="text-[#D8D3C8]/65">AI Lead Research Agent</span></li>
              <li><span className="text-[#D8D3C8]/65">AI Business Automation</span></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B8C8B0] mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D8D3C8]">
              <li>
                <span className="text-[#D8D3C8]/65 block text-[11px]">Email:</span>
                <a href={`mailto:${personal.email}`} className="text-white hover:text-[#FF665A] font-mono">
                  {personal.email}
                </a>
              </li>
              <li>
                <span className="text-[#D8D3C8]/65 block text-[11px]">WhatsApp / Phone:</span>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#B8C8B0] font-mono"
                >
                  {personal.phone}
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onOpenEditModal}
                  className="text-xs font-bold text-[#315CFF] hover:text-[#FF665A] underline cursor-pointer"
                >
                  Edit Profile Links
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8D3C8]/75">
          <p>
            © {new Date().getFullYear()} {personal.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenChat}
              className="text-[#B8C8B0] hover:text-white font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Bilal AI Assistant</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
