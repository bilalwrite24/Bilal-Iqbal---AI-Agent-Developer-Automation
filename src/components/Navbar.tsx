import React, { useState, useEffect } from 'react';
import { Bot, Calendar, Settings2, Menu, X, GraduationCap } from 'lucide-react';
import { Magnetic } from './motion/MotionPrimitives';

export type ActiveRouteView = 'portfolio' | 'academy';

interface NavbarProps {
  activeView: ActiveRouteView;
  onNavigateView: (view: ActiveRouteView, sectionId?: string) => void;
  onOpenEditModal: () => void;
  onOpenChat: () => void;
  whatsappUrl: string;
  calendlyUrl: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigateView,
  onOpenEditModal,
  onOpenChat,
  whatsappUrl,
  calendlyUrl,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: Array<{ label: string; view: ActiveRouteView; sectionId?: string }> = [
    { label: 'Home', view: 'portfolio', sectionId: 'home' },
    { label: 'About', view: 'portfolio', sectionId: 'about' },
    { label: 'Skills', view: 'portfolio', sectionId: 'skills' },
    { label: 'Projects', view: 'portfolio', sectionId: 'projects' },
    { label: 'ML Academy', view: 'academy' },
    { label: 'Contact', view: 'portfolio', sectionId: 'contact' },
  ];

  const handleNavClick = (item: { label: string; view: ActiveRouteView; sectionId?: string }) => {
    setMobileMenuOpen(false);
    onNavigateView(item.view, item.sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F3F0E8]/94 backdrop-blur-md border-b border-[#171717]/15 py-2.5 shadow-sm'
          : 'bg-[#F3F0E8]/82 backdrop-blur-sm border-b border-[#171717]/10 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Zone 1: Editorial Logo Stamp */}
          <button
            type="button"
            onClick={() => onNavigateView('portfolio', 'home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-[#171717] text-[#F3F0E8] border border-[#171717] flex items-center justify-center font-display font-extrabold text-base tracking-wide group-hover:bg-[#315CFF] group-hover:border-[#315CFF] transition-colors">
              BI
            </span>
            <span className="font-display font-extrabold text-xl uppercase tracking-tight text-[#171717] group-hover:text-[#315CFF] transition-colors">
              Bilal Iqbal
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Editorial Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isAcademyActive = item.view === 'academy' && activeView === 'academy';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 pb-0.5 border-b-2 ${
                    isAcademyActive
                      ? 'text-[#315CFF] border-[#315CFF]'
                      : 'text-[#171717]/80 border-transparent hover:text-[#171717] hover:border-[#FF665A]'
                  }`}
                >
                  {item.view === 'academy' && (
                    <GraduationCap className="w-3.5 h-3.5 text-[#315CFF]" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact Editorial Actions */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenEditModal}
              title="Edit Profile Links (Calendly, Instagram, WhatsApp)"
              aria-label="Edit Profile Links"
              className="p-2 text-[#171717]/75 hover:text-[#171717] hover:bg-[#EAE5D9] rounded-lg transition-colors border border-[#171717]/15 cursor-pointer"
            >
              <Settings2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenChat}
              className="px-3 py-2 text-xs font-bold rounded-lg bg-white hover:bg-[#EAE5D9] text-[#171717] border border-[#171717]/20 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5 text-[#315CFF]" />
              <span>AI Chat</span>
            </button>

            <Magnetic strength={0.16}>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-bold rounded-lg bg-[#315CFF] hover:bg-[#171717] text-white border border-[#171717] shadow-[2px_2px_0px_#171717] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Call</span>
              </a>
            </Magnetic>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => onNavigateView(activeView === 'academy' ? 'portfolio' : 'academy')}
              className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-[#171717] text-[#F3F0E8] whitespace-nowrap cursor-pointer"
            >
              {activeView === 'academy' ? 'Portfolio' : 'ML Academy'}
            </button>
            <button
              type="button"
              onClick={onOpenChat}
              className="p-2 text-[#171717] bg-white rounded-lg border border-[#171717]/20 cursor-pointer"
              aria-label="Open Bilal AI Assistant"
            >
              <Bot className="w-5 h-5 text-[#315CFF]" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#171717] hover:bg-[#EAE5D9] rounded-lg cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-2xl bg-white border-2 border-[#171717] editorial-shadow-sm">
            <nav className="flex flex-col gap-1 pb-3 border-b border-[#171717]/12">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`px-3 py-2.5 text-sm font-semibold text-left rounded-lg transition-colors ${
                    item.view === 'academy' && activeView === 'academy'
                      ? 'bg-[#315CFF] text-white'
                      : 'text-[#171717] hover:bg-[#F3F0E8]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="pt-3 flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 text-xs font-bold rounded-lg bg-[#B8C8B0]/45 text-[#171717] border border-[#171717]/20 flex items-center justify-center gap-2"
              >
                <span>WhatsApp (+92 320 9635410)</span>
              </a>
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 text-xs font-bold rounded-lg bg-[#315CFF] text-white border border-[#171717] flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Strategy Call</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditModal();
                }}
                className="w-full py-2 px-3 text-xs text-[#52504A] hover:text-[#171717] flex items-center justify-center gap-1.5"
              >
                <Settings2 className="w-3.5 h-3.5" />
                <span>Edit Links &amp; Socials</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
