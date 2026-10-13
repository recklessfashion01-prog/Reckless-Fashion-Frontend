import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '201041284366';
  const displayPhone = '+20 104 128 4366';
  const defaultMessage = 'Hi RECKLESS! I have an inquiry regarding streetwear pieces, sizing, and order delivery.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 font-mono">
      {/* Mini Chat Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-reckless-dark border border-white/20 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.85)] text-reckless-offwhite animate-fade-in relative backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <WhatsAppIcon variant="branded" className="w-8 h-8 shrink-0 filter drop-shadow-[0_2px_6px_rgba(37,211,102,0.4)]" />
              <div>
                <h4 className="font-display font-bold text-xs uppercase text-white tracking-wider">
                  RECKLESS WHATSAPP
                </h4>
                <span className="text-[10px] text-[#25D366] flex items-center gap-1.5 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                  Official Live Support
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-reckless-muted hover:text-white p-1 transition-colors"
              aria-label="Close WhatsApp card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="py-3 space-y-2 text-xs">
            <p className="text-reckless-muted text-[11px] leading-relaxed">
              Have questions about sizing, drops, order status, or exchanges? Chat directly with our Cairo dispatch & styling team.
            </p>
            <div className="p-2.5 bg-black/60 border border-white/10 text-white text-[11px] flex items-center justify-between">
              <div>
                <span className="text-reckless-acid block text-[9px] uppercase font-bold tracking-wider">
                  WHATSAPP HOTLINE
                </span>
                <span className="font-mono font-bold text-xs text-white">{displayPhone}</span>
              </div>
              <WhatsAppIcon variant="monochrome" className="w-4 h-4 text-[#25D366]" />
            </div>
          </div>

          {/* Action Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 bg-[#25D366] hover:bg-[#1EBE5D] text-black font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
          >
            <WhatsAppIcon variant="monochrome" className="w-4 h-4 fill-black" />
            <span>OPEN WHATSAPP CHAT</span>
            <Send className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="relative group">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_4px_25px_rgba(37,211,102,0.45)] hover:scale-110 hover:shadow-[0_4px_35px_rgba(37,211,102,0.7)] transition-all duration-300 active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          {/* Authentic WhatsApp Icon with clean white phone receiver */}
          <WhatsAppIcon variant="branded" className="w-9 h-9 drop-shadow-md" />

          {/* Active Status Pulse Indicator */}
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-reckless-acid rounded-full border-2 border-black flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
          </span>
        </button>

        {/* Hover Tooltip when closed */}
        {!isOpen && (
          <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-black/95 text-white border border-white/20 px-3 py-1.5 text-[11px] whitespace-nowrap shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase flex items-center gap-2">
            <WhatsAppIcon variant="monochrome" className="w-3.5 h-3.5 text-[#25D366]" />
            <span>Chat on WhatsApp ({displayPhone})</span>
          </div>
        )}
      </div>
    </div>
  );
};
