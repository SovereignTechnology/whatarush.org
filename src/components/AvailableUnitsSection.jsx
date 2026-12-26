import React, { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import Reveal from '@/components/Reveal';
import RentalUnitCard from './RentalUnitCard';
import PropertyGallery from './PropertyGallery';

const AvailableUnitsSection = () => {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (!showVideo) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShowVideo(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showVideo]);

  return (
    <section id="available-units" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-700 bg-clip-text text-transparent">
            Palapa Rental
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your perfect beachfront retreat in La Libertad, El Salvador
          </p>
          <button
            type="button"
            onClick={() => setShowVideo(true)}
            className="mt-4 inline-flex items-center gap-2 text-teal-700 hover:text-teal-900 font-semibold text-xl transition-colors duration-300"
          >
            <Play className="w-5 h-5 fill-current" />
            Watch Video Tour
          </button>
        </Reveal>

        <div className="relative mb-0 lg:mb-0">
          {/* Left: Rental Details - determines container height */}
          <div className="lg:w-[calc(50%-0.75rem)]">
            <RentalUnitCard />
          </div>

          {/* Right: Property Gallery - fills the card height */}
          <Reveal className="mt-4 lg:mt-0 lg:absolute lg:top-0 lg:right-0 lg:bottom-0 lg:w-[calc(50%-0.75rem)]">
            <PropertyGallery />
          </Reveal>
        </div>

      </div>

      {/* Fullscreen video tour. autoPlay with sound is allowed: it follows the click. */}
      {showVideo && (
        <div
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4"
          onClick={() => setShowVideo(false)}
        >
          <button
            onClick={() => setShowVideo(false)}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors text-white"
            aria-label="Close video"
          >
            <X className="w-6 h-6" />
          </button>
          <video
            src="/images/property-video/palaparental.mp4"
            controls
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            onEnded={() => setShowVideo(false)}
            aria-label="Palapa rental video tour"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </section>
  );
};

export default AvailableUnitsSection;
