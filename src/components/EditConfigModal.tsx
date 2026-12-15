import React, { useState } from 'react';
import { X, Save, RotateCcw, Link2, Instagram, Calendar, Phone, Mail, Check } from 'lucide-react';

interface EditConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: {
    instagramUrl: string;
    calendlyUrl: string;
    email: string;
    phone: string;
    whatsappUrl: string;
  };
  onSave: (newConfig: {
    instagramUrl: string;
    calendlyUrl: string;
    email: string;
    phone: string;
    whatsappUrl: string;
  }) => void;
  onReset: () => void;
}

export const EditConfigModal: React.FC<EditConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
  onReset,
}) => {
  const [formData, setFormData] = useState({ ...config });
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  const handleReset = () => {
    onReset();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171717]/75 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl bg-[#F3F0E8] border-2 border-[#171717] editorial-shadow p-6 sm:p-8 relative text-left text-[#171717]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#171717]/15">
          <div>
            <h3 className="font-display text-2xl font-extrabold uppercase text-[#171717] flex items-center gap-2">
              <Link2 className="w-5 h-5 text-[#315CFF]" />
              <span>Edit Profile &amp; Booking URLs</span>
            </h3>
            <p className="text-xs text-[#52504A] mt-0.5">
              Customize placeholder links (Instagram, Calendly) with your active URLs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#52504A] hover:text-[#171717] rounded-lg hover:bg-[#EAE5D9] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#171717] mb-1 flex items-center gap-1.5">
              <Instagram className="w-3.5 h-3.5 text-[#FF665A]" />
              <span>Instagram Profile URL (Editable Placeholder)</span>
            </label>
            <input
              type="url"
              value={formData.instagramUrl}
              onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
              placeholder="https://instagram.com/yourhandle"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#171717]/20 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#315CFF]"
            />
            <p className="text-[11px] text-[#52504A] mt-1">
              Replace with your actual Instagram handle URL when ready.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#171717] mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#315CFF]" />
              <span>Calendly Booking URL</span>
            </label>
            <input
              type="url"
              value={formData.calendlyUrl}
              onChange={(e) => setFormData({ ...formData, calendlyUrl: e.target.value })}
              placeholder="https://calendly.com/your-username/meeting"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#171717]/20 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#315CFF]"
            />
            <p className="text-[11px] text-[#52504A] mt-1">
              Powers all &ldquo;Book Strategy Call&rdquo; and &ldquo;Book Call&rdquo; buttons.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#171717] mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#171717]" />
              <span>WhatsApp Direct Link (e.g. https://wa.me/923209635410)</span>
            </label>
            <input
              type="text"
              value={formData.whatsappUrl}
              onChange={(e) => setFormData({ ...formData, whatsappUrl: e.target.value })}
              placeholder="https://wa.me/923209635410"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#171717]/20 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#315CFF]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#171717] mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#315CFF]" />
              <span>Email Address</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="bilalwrite24@gmail.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#171717]/20 text-xs sm:text-sm text-[#171717] focus:outline-none focus:border-[#315CFF]"
            />
          </div>

          {savedSuccess && (
            <div className="p-3 rounded-xl bg-[#B8C8B0] border border-[#171717] text-[#171717] text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 text-[#171717]" />
              <span>Settings updated successfully!</span>
            </div>
          )}

          <div className="pt-4 border-t border-[#171717]/15 flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 text-xs font-bold text-[#52504A] hover:text-[#171717] flex items-center gap-1.5 hover:bg-[#EAE5D9] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold text-[#52504A] hover:text-[#171717] rounded-lg hover:bg-[#EAE5D9] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#315CFF] hover:bg-[#171717] text-white font-bold text-xs border border-[#171717] flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Links</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
