import React, { useState } from 'react';
import { MessageCircle, X, ExternalLink, Send } from 'lucide-react';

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
        <div className="mb-3 w-80 bg-reckless-dark border border-white/20 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.8)] text-reckless-offwhite animate-fade-in relative">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-black font-bold">
                <MessageCircle className="w-4 h-4 fill-black" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs uppercase text-white tracking-wider">
                  RECKLESS WHATSAPP SUPPORT
                </h4>
                <span className="text-[10px] text-[#25D366] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-ping" />
                  Online & Active
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-reckless-muted hover:text-white p-1"
              aria-label="Close WhatsApp card"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="py-3 space-y-2 text-xs">
            <p className="text-reckless-muted text-[11px] leading-relaxed">
              Have questions about sizing, styling, order tracking, or returns? Chat directly with our Cairo team.
            </p>
            <div className="p-2.5 bg-black/60 border border-white/10 text-white text-[11px]">
              <span className="text-reckless-acid block text-[10px] uppercase font-bold">OFFICIAL SUPPORT:</span>
              <span className="font-mono">{displayPhone}</span>
            </div>
          </div>

          {/* Action Button */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 bg-[#25D366] hover:bg-[#20bd5a] text-black font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg"
          >
            <span>START WHATSAPP CHAT</span>
            <Send className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="relative group">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black flex items-center justify-center shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_0_35px_rgba(37,211,102,0.6)] transition-all duration-300"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-black text-black" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-reckless-acid rounded-full border-2 border-reckless-black flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-black" />
          </span>
        </button>

        {/* Hover Tooltip when closed */}
        {!isOpen && (
          <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-reckless-black/95 text-white border border-white/20 px-3 py-1.5 text-[11px] whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase">
            Chat on WhatsApp ({displayPhone})
          </div>
        )}
      </div>
    </div>
  );
};
