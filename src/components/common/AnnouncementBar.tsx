import React from 'react';
import { Flame, ShieldCheck, Truck, Zap } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const tickerItems = [
    { icon: <Zap className="w-3.5 h-3.5 text-reckless-acid inline mr-2" />, text: 'SPRING DROP 01 RESTOCKED IN LIMITED QUANTITIES' },
    { icon: <Truck className="w-3.5 h-3.5 text-reckless-offwhite inline mr-2" />, text: 'FREE EXPRESS SHIPPING OVER 1,500 EGP' },
    { icon: <ShieldCheck className="w-3.5 h-3.5 text-reckless-acid inline mr-2" />, text: '100% CASH ON DELIVERY (COD) NATIONWIDE' },
    { icon: <Flame className="w-3.5 h-3.5 text-reckless-accent inline mr-2" />, text: 'LOUD. YOUNG. RECKLESS.' },
    { icon: <Zap className="w-3.5 h-3.5 text-reckless-acid inline mr-2" />, text: 'NEW HEAVYWEIGHT 450 GSM FLEECE DROPPED' },
  ];

  return (
    <div className="bg-reckless-dark border-b border-white/10 text-reckless-offwhite py-2 overflow-hidden select-none relative z-30">
      <div className="flex whitespace-nowrap animate-marquee-smooth font-mono text-[11px] uppercase tracking-widest font-semibold items-center">
        {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-6 opacity-90 hover:opacity-100 transition-opacity">
            {item.icon}
            <span>{item.text}</span>
            <span className="mx-6 text-white/30">///</span>
          </div>
        ))}
      </div>
    </div>
  );
};
