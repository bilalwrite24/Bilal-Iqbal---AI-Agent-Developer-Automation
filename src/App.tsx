import React, { useState, useEffect, useCallback } from 'react';
import { INITIAL_PORTFOLIO_CONFIG } from './data/portfolioData';
import { Navbar, ActiveRouteView } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { EarningCalculatorSection } from './components/EarningCalculatorSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BilalChatbot } from './components/BilalChatbot';
import { EditConfigModal } from './components/EditConfigModal';
import { AcademyShell } from './components/academy/AcademyShell';

const STORAGE_KEY = 'bilal_iqbal_portfolio_config_v1';

export default function App() {
  const [personalConfig, setPersonalConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_PORTFOLIO_CONFIG.personal,
          ...parsed,
        };
      }
    } catch (e) {
      console.warn('Failed to parse saved config from localStorage', e);
    }
    return INITIAL_PORTFOLIO_CONFIG.personal;
  });

  const [activeView, setActiveView] = useState<ActiveRouteView>(() =>
    window.location.hash === '#ml-academy' ? 'academy' : 'portfolio'
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatPrompt, setChatPrompt] = useState<string | null>(null);
  const [selectedTierForContact, setSelectedTierForContact] = useState<string>('AI Agent Development');

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#ml-academy') {
        setActiveView('academy');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (window.location.hash && window.location.hash !== '#ml-academy') {
        setActiveView('portfolio');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigateView = useCallback((view: ActiveRouteView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'academy') {
      if (window.location.hash !== '#ml-academy') {
        window.history.replaceState(null, '', '#ml-academy');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (window.location.hash === '#ml-academy') {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSaveConfig = (newConfig: {
    instagramUrl: string;
    calendlyUrl: string;
    email: string;
    phone: string;
    whatsappUrl: string;
  }) => {
    const updated = {
      ...personalConfig,
      ...newConfig,
    };
    setPersonalConfig(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newConfig));
    } catch (e) {
      console.warn('Failed to save config to localStorage', e);
    }
  };

  const handleResetConfig = () => {
    setPersonalConfig(INITIAL_PORTFOLIO_CONFIG.personal);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Failed to remove config', e);
    }
  };

  const handleOpenChatWithPrompt = (prompt: string) => {
    setChatPrompt(prompt);
    setIsChatOpen(true);
  };

  const handleSelectTierForContact = (tierTitle: string) => {
    setSelectedTierForContact(tierTitle);
  };

  return (
    <div className="min-h-screen bg-[#F3F0E8] text-[#171717] paper-grain flex flex-col font-sans selection:bg-[#315CFF] selection:text-[#F3F0E8] overflow-x-clip">
      <Navbar
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onOpenEditModal={() => setIsEditModalOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        whatsappUrl={personalConfig.whatsappUrl}
        calendlyUrl={personalConfig.calendlyUrl}
      />

      {activeView === 'academy' ? (
        <main className="flex-1">
          <AcademyShell
            onBackToPortfolio={() => handleNavigateView('portfolio', 'home')}
            onAskChatbot={handleOpenChatWithPrompt}
          />
        </main>
      ) : (
        <main className="flex-1">
          <Hero
            personal={personalConfig}
            stats={INITIAL_PORTFOLIO_CONFIG.stats}
            onOpenChat={() => setIsChatOpen(true)}
            onOpenEditModal={() => setIsEditModalOpen(true)}
            onOpenAcademy={() => handleNavigateView('academy')}
          />

          <MarqueeSection projects={INITIAL_PORTFOLIO_CONFIG.projects} />

          <AboutSection />

          <ServicesSection
            services={INITIAL_PORTFOLIO_CONFIG.servicesList}
            onSelectService={handleSelectTierForContact}
          />

          <ProjectsSection
            projects={INITIAL_PORTFOLIO_CONFIG.projects}
            onOpenChatWithPrompt={handleOpenChatWithPrompt}
          />

          <SkillsSection />

          <ExperienceSection experiences={INITIAL_PORTFOLIO_CONFIG.experiences} />

          <EducationSection education={INITIAL_PORTFOLIO_CONFIG.education} />

          <EarningCalculatorSection
            servicePricing={INITIAL_PORTFOLIO_CONFIG.servicePricing}
            earningScenarios={INITIAL_PORTFOLIO_CONFIG.earningScenarios}
            calendlyUrl={personalConfig.calendlyUrl}
            onSelectTierForContact={handleSelectTierForContact}
          />

          <ContactSection
            personal={personalConfig}
            selectedTier={selectedTierForContact}
            onOpenEditModal={() => setIsEditModalOpen(true)}
            onOpenChat={() => setIsChatOpen(true)}
          />
        </main>
      )}

      <Footer
        personal={personalConfig}
        onOpenEditModal={() => setIsEditModalOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
      />

      <BilalChatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
        externalPrompt={chatPrompt}
        onClearExternalPrompt={() => setChatPrompt(null)}
        whatsappUrl={personalConfig.whatsappUrl}
        email={personalConfig.email}
        phone={personalConfig.phone}
        calendlyUrl={personalConfig.calendlyUrl}
        portraitImage={personalConfig.portraitImage}
      />

      <EditConfigModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        config={{
          instagramUrl: personalConfig.instagramUrl,
          calendlyUrl: personalConfig.calendlyUrl,
          email: personalConfig.email,
          phone: personalConfig.phone,
          whatsappUrl: personalConfig.whatsappUrl,
        }}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}
