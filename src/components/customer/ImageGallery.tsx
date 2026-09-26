import React, { useState } from 'react';
import { Play, Image as ImageIcon, Maximize2, X } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  videoUrl?: string;
  productName: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, videoUrl, productName }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Main Viewport */}
      <div className="relative aspect-[3/4] bg-reckless-black border border-white/10 overflow-hidden group">
        {showVideo && videoUrl ? (
          <div className="w-full h-full flex items-center justify-center bg-black">
            <video
              src={videoUrl}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <img
            src={images[activeIndex] || images[0]}
            alt={productName}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
            onClick={() => setLightboxOpen(true)}
          />
        )}

        {/* Fullscreen Trigger */}
        {!showVideo && (
          <button
            onClick={() => setLightboxOpen(true)}
            className="absolute bottom-3 right-3 p-2 bg-black/70 border border-white/20 text-white hover:bg-black transition-colors opacity-0 group-hover:opacity-100"
            aria-label="Enlarge image"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Thumbnails Row */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveIndex(idx);
              setShowVideo(false);
            }}
            className={`w-20 h-24 shrink-0 border overflow-hidden transition-all ${
              !showVideo && activeIndex === idx
                ? 'border-reckless-offwhite ring-1 ring-white'
                : 'border-white/15 opacity-60 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`${productName} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}

        {videoUrl && (
          <button
            onClick={() => setShowVideo(true)}
            className={`w-20 h-24 shrink-0 border flex flex-col items-center justify-center bg-reckless-card transition-all ${
              showVideo
                ? 'border-reckless-acid text-reckless-acid ring-1 ring-reckless-acid'
                : 'border-white/15 text-reckless-muted hover:text-white'
            }`}
          >
            <Play className="w-6 h-6 mb-1 fill-current" />
            <span className="font-mono text-[9px] uppercase tracking-wider font-bold">VIDEO</span>
          </button>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 text-white bg-black/50 border border-white/20 hover:bg-white hover:text-black transition-colors"
            aria-label="Close fullscreen view"
          >
            <X className="w-6 h-6" />
          </button>

          <img
            src={images[activeIndex]}
            alt={productName}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      )}
    </div>
  );
};
