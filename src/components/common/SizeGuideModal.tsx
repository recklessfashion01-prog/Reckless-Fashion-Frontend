import React, { useState } from 'react';
import { X, Ruler, CheckCircle2 } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose, category = 'Tops' }) => {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  if (!isOpen) return null;

  const measurements = [
    { size: 'S', chestCm: '116', chestIn: '45.6', lengthCm: '72', lengthIn: '28.3', shoulderCm: '56', shoulderIn: '22.0', sleeveCm: '23', sleeveIn: '9.0' },
    { size: 'M', chestCm: '122', chestIn: '48.0', lengthCm: '74', lengthIn: '29.1', shoulderCm: '58', shoulderIn: '22.8', sleeveCm: '24', sleeveIn: '9.4' },
    { size: 'L', chestCm: '128', chestIn: '50.4', lengthCm: '76', lengthIn: '29.9', shoulderCm: '60', shoulderIn: '23.6', sleeveCm: '25', sleeveIn: '9.8' },
    { size: 'XL', chestCm: '134', chestIn: '52.8', lengthCm: '78', lengthIn: '30.7', shoulderCm: '62', shoulderIn: '24.4', sleeveCm: '26', sleeveIn: '10.2' },
    { size: 'XXL', chestCm: '140', chestIn: '55.1', lengthCm: '80', lengthIn: '31.5', shoulderCm: '64', shoulderIn: '25.2', sleeveCm: '27', sleeveIn: '10.6' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-2xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-reckless-acid" />
            <h3 className="font-display font-bold text-lg uppercase text-white tracking-widest">
              RECKLESS BOX-FIT SIZE GUIDE
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white" aria-label="Close size guide">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Fit Notice */}
        <div className="my-5 p-4 bg-reckless-charcoal/60 border border-white/10 flex items-start gap-3 text-xs font-mono">
          <CheckCircle2 className="w-4 h-4 text-reckless-acid shrink-0 mt-0.5" />
          <p className="text-reckless-offwhite leading-relaxed">
            All RECKLESS garments feature an intentional <span className="text-white font-bold uppercase">boxy oversized streetwear silhouette</span> with dropped shoulders. Order your true size for the intended drape, or size down one step for a traditional tailored fit.
          </p>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs uppercase text-reckless-muted">GARMENT MEASUREMENTS ({category})</span>
          <div className="inline-flex border border-white/20 p-0.5 bg-black">
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 font-mono text-xs ${unit === 'cm' ? 'bg-white text-black font-bold' : 'text-reckless-muted hover:text-white'}`}
            >
              CM
            </button>
            <button
              onClick={() => setUnit('in')}
              className={`px-3 py-1 font-mono text-xs ${unit === 'in' ? 'bg-white text-black font-bold' : 'text-reckless-muted hover:text-white'}`}
            >
              INCHES
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-white/10 mb-6">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-reckless-black text-reckless-muted border-b border-white/10 uppercase">
              <tr>
                <th className="p-3">SIZE</th>
                <th className="p-3">CHEST WIDTH</th>
                <th className="p-3">BODY LENGTH</th>
                <th className="p-3">SHOULDER WIDTH</th>
                <th className="p-3">SLEEVE LENGTH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {measurements.map((row) => (
                <tr key={row.size} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-white font-display">{row.size}</td>
                  <td className="p-3">{unit === 'cm' ? `${row.chestCm} cm` : `${row.chestIn}"`}</td>
                  <td className="p-3">{unit === 'cm' ? `${row.lengthCm} cm` : `${row.lengthIn}"`}</td>
                  <td className="p-3">{unit === 'cm' ? `${row.shoulderCm} cm` : `${row.shoulderIn}"`}</td>
                  <td className="p-3">{unit === 'cm' ? `${row.sleeveCm} cm` : `${row.sleeveIn}"`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Model Spec */}
        <div className="border-t border-white/10 pt-4 font-mono text-xs text-reckless-muted flex flex-col sm:flex-row justify-between gap-2">
          <div><span className="text-white font-bold">MALE MODEL:</span> 185 cm / 78 kg — Wearing Size <span className="text-reckless-acid font-bold">L</span></div>
          <div><span className="text-white font-bold">FEMALE MODEL:</span> 173 cm / 55 kg — Wearing Size <span className="text-reckless-acid font-bold">M</span></div>
        </div>
      </div>
    </div>
  );
};
