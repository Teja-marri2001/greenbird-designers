import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { openWhatsApp } from '../../utils/whatsapp';

/**
 * Floating WhatsApp Concierge Widget
 * Sticky, bottom-right floating badge that allows instant chat with GreenBird Designers.
 */
const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleChat = () => {
    openWhatsApp({
      type: 'general',
      text: 'Hello GreenBird Designers! ✨ I would like to discuss a custom clothing design requirement.',
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-end gap-3 pointer-events-auto">
      {/* Micro-tooltip */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md text-stone-800 text-xs px-3.5 py-2 rounded-full shadow-lg border border-forest-900/10 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium">Tailor Concierge Online</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            aria-label="Close tooltip"
            className="text-stone-400 hover:text-stone-700 ml-1"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating CTA Button */}
      <button
        onClick={handleChat}
        aria-label="Chat with GreenBird Designers on WhatsApp"
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 group"
      >
        <MessageCircle className="w-7 h-7 fill-white/20 stroke-[2] group-hover:rotate-12 transition-transform duration-300" />
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
