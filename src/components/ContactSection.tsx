import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Instagram,
  Calendar,
  Send,
  Check,
  Copy,
  ExternalLink,
  Bot,
} from 'lucide-react';
import { AnimatedSectionHeading } from './motion/MotionPrimitives';

interface ContactSectionProps {
  personal: {
    fullName: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    instagramUrl: string;
    calendlyUrl: string;
    location: string;
  };
  selectedTier?: string;
  onOpenEditModal: () => void;
  onOpenChat: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  personal,
  selectedTier,
  onOpenEditModal,
  onOpenChat,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: selectedTier || 'AI Agent Development',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.projectType,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setStatusMessage('Thank you! Your inquiry has been received. Bilal will follow up directly.');
      } else {
        window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(
          `Project Inquiry: ${formData.projectType} from ${formData.name}`
        )}&body=${encodeURIComponent(
          `Hi Bilal,\n\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}`
        )}`;
        setSubmitted(true);
        setStatusMessage('Opening your email client to send message to Bilal directly...');
      }
    } catch {
      window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${formData.projectType}`
      )}&body=${encodeURIComponent(
        `Hi Bilal,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      setSubmitted(true);
      setStatusMessage('Opening email client...');
    } finally {
      setSubmitting(false);
    }
  };

  const generateWhatsAppMessage = () => {
    const text = encodeURIComponent(
      `Hi Bilal, I visited your portfolio website. I'm interested in discussing a project (${formData.projectType || 'AI Development'}).`
    );
    return `https://wa.me/923209635410?text=${text}`;
  };

  return (
    <section id="contact" className="py-24 bg-[#EAE5D9]/65 border-t border-[#171717]/12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeading
          eyebrow="Direct Communication"
          title="Let's Build Your Next AI Agent or B2B Pipeline"
          description="Reach out through your preferred channel for project consultations, custom AI automations, or direct contracts. Response within 24 hours."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-white border border-[#171717]/20 editorial-shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#315CFF] flex items-center justify-center text-white shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono font-bold text-[#52504A] uppercase tracking-wider">
                      Email Address
                    </p>
                    <p className="text-sm sm:text-base font-bold text-[#171717] font-mono break-all">
                      {personal.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 text-[#52504A] hover:text-[#171717] rounded-lg hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                  title="Copy Email"
                  aria-label="Copy Email Address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-[#315CFF]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-[#171717]/10 flex items-center justify-between">
                <span className="text-xs text-[#52504A]">Direct Inquiries &amp; RFPs</span>
                <a
                  href={`mailto:${personal.email}`}
                  className="px-3 py-1.5 rounded-lg bg-[#F3F0E8] hover:bg-[#315CFF] text-[#171717] hover:text-white border border-[#171717]/20 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Send Email</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* WhatsApp & Phone Card */}
            <div className="p-5 rounded-2xl bg-white border border-[#171717]/20 editorial-shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#B8C8B0] border border-[#171717] flex items-center justify-center text-[#171717] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono font-bold text-[#52504A] uppercase tracking-wider">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm sm:text-base font-bold text-[#171717] font-mono">
                      {personal.phone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="p-2 text-[#52504A] hover:text-[#171717] rounded-lg hover:bg-[#F3F0E8] transition-colors cursor-pointer"
                  title="Copy Phone Number"
                  aria-label="Copy Phone Number"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-[#315CFF]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-[#171717]/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#171717]">Fastest response channel</span>
                <a
                  href={personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#171717] hover:bg-[#315CFF] text-[#F3F0E8] text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>WhatsApp Chat</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Meeting Booking (Calendly) Card */}
            <div className="p-5 rounded-2xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] editorial-shadow-blue">
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-11 h-11 rounded-xl bg-[#FF665A] flex items-center justify-center text-white shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono font-bold text-[#B8C8B0] uppercase tracking-wider">
                    1-on-1 Consultation
                  </p>
                  <p className="text-base font-bold text-[#F3F0E8]">Book a Strategy Call</p>
                </div>
              </div>
              <p className="text-xs text-[#D8D3C8] mb-4 leading-relaxed">
                Schedule a 20-minute architecture session on Calendly to audit your sales workflows or plan a custom AI agent.
              </p>
              <a
                href={personal.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-[#315CFF] hover:bg-[#FF665A] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Open Calendly Booking Calendar</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Social Professional Links Grid */}
            <div className="p-5 rounded-2xl bg-white border border-[#171717]/20">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#52504A]">
                  Professional Profiles:
                </p>
                <button
                  type="button"
                  onClick={onOpenEditModal}
                  className="text-[11px] font-bold text-[#315CFF] hover:text-[#171717] underline cursor-pointer"
                >
                  Edit Links
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 hover:border-[#315CFF] flex items-center gap-2.5 text-xs text-[#171717] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#315CFF] shrink-0" />
                  <span className="truncate font-bold">LinkedIn</span>
                </a>

                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 hover:border-[#171717] flex items-center gap-2.5 text-xs text-[#171717] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#171717] shrink-0" />
                  <span className="truncate font-bold">GitHub</span>
                </a>

                <a
                  href={personal.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 hover:border-[#FF665A] flex items-center gap-2.5 text-xs text-[#171717] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#FF665A] shrink-0" />
                  <span className="truncate font-bold">Instagram</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenChat}
                  className="p-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 hover:border-[#315CFF] flex items-center gap-2.5 text-xs text-[#315CFF] transition-colors text-left cursor-pointer"
                >
                  <Bot className="w-4 h-4 text-[#315CFF] shrink-0" />
                  <span className="truncate font-bold">Bilal AI Bot</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border-2 border-[#171717] editorial-shadow p-6 sm:p-8 relative">
              <div className="mb-6">
                <h3 className="font-display text-3xl font-extrabold uppercase text-[#171717]">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-[#52504A] mt-1">
                  Fill in your project requirements below to receive a custom proposal and scope breakdown.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-[#B8C8B0]/35 border-2 border-[#171717] text-[#171717] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#315CFF] flex items-center justify-center text-white">
                      <Check className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#171717] text-base">
                        Inquiry Submitted Successfully
                      </h4>
                      <p className="text-xs text-[#52504A]">{statusMessage}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#171717]/15 flex flex-wrap gap-3">
                    <a
                      href={generateWhatsAppMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#171717] hover:bg-[#315CFF] text-white font-bold text-xs flex items-center gap-2 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Also Ping on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-white border border-[#171717]/25 text-[#171717] text-xs font-bold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#171717] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/20 text-sm text-[#171717] placeholder-[#52504A]/70 focus:outline-none focus:border-[#315CFF] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#171717] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/20 text-sm text-[#171717] placeholder-[#52504A]/70 focus:outline-none focus:border-[#315CFF] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5">
                      Service / Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/20 text-sm text-[#171717] focus:outline-none focus:border-[#315CFF] transition-colors"
                    >
                      <option value="AI Agent Development">AI Agent Development ($1,000–$3,000+)</option>
                      <option value="Intermediate AI Solution">Intermediate AI Solution ($500–$1,000)</option>
                      <option value="Basic AI Project">Basic AI Automation ($150–$500)</option>
                      <option value="B2B Lead Generation Pipeline">B2B Lead Generation &amp; ICP Scoring</option>
                      <option value="Monthly Retainer & Maintenance">Monthly Maintenance ($100–$300/mo)</option>
                      <option value="Custom Consultation">Custom Enterprise Architecture</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171717] mb-1.5">
                      Project Details &amp; Goals *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe what you want to automate, your target market, or the AI agent you'd like to build..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/20 text-sm text-[#171717] placeholder-[#52504A]/70 focus:outline-none focus:border-[#315CFF] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#315CFF] hover:bg-[#171717] text-white font-bold text-sm border border-[#171717] editorial-shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Submitting...' : 'Send Inquiry to Bilal'}</span>
                    </button>

                    <a
                      href={generateWhatsAppMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#B8C8B0]/50 hover:bg-[#B8C8B0] border border-[#171717] text-[#171717] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#171717]" />
                      <span>Or Send via WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-[11px] text-[#52504A] text-center sm:text-left pt-2">
                    Direct Email:{' '}
                    <span className="text-[#171717] font-mono font-semibold">bilalwrite24@gmail.com</span>{' '}
                    | WhatsApp:{' '}
                    <span className="text-[#171717] font-mono font-semibold">+92 320 9635410</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
