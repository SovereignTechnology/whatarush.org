import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContactChoiceModal from '@/components/ContactChoiceModal';
import HeroVideo from '@/components/HeroVideo';

const HeroSection = () => {
  // Mount the video only after the page has fully loaded so it never competes
  // with the hero image / critical assets. It starts false, so it is naturally
  // absent from the SSG snapshot (effects don't run server-side) and appears
  // only after the client hydrates and the window `load` fires.
  const [showVideo, setShowVideo] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (document.readyState === 'complete') {
      setShowVideo(true);
      return undefined;
    }
    const onLoad = () => setShowVideo(true);
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const scrollToNextSection = () => {
    const horseSection = document.getElementById('horse-riding');
    if (horseSection) {
      horseSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background: static image base layer with the rotating video above it */}
      <div className="absolute inset-0 w-full h-full">
        <picture>
          <source srcSet="/images/hero-background.webp" type="image/webp" />
          <img
            src="/images/hero-background.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
            fetchpriority="high"
          />
        </picture>
        {showVideo && <HeroVideo />}
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Glassmorphism Container. The entrance runs on this element, not its
            parent: a blur inside a fading parent only pops in once the fade ends. */}
        <div className="animate-hero-rise backdrop-blur-md bg-white/10 rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          <h1
            className="animate-hero-pop anim-delay-200 text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-300 via-teal-300 to-sky-400 bg-clip-text text-transparent leading-tight"
            style={{ textShadow: '0 4px 20px rgba(45, 212, 191, 0.3)' }}
          >
            WHAT A RUSH!
          </h1>

          <p className="animate-hero-rise-sm anim-delay-400 text-xl md:text-3xl text-white font-light tracking-wide">
            Experience the thrill of Beachfront Horseback riding
          </p>

          <p className="animate-hero-rise-sm anim-delay-600 text-lg md:text-xl text-white/90 font-light tracking-wide mt-4">
            Scenic sugar cane fields, estuaries and guided wooded trail rides.
          </p>

          <Button
            onClick={() => setContactOpen(true)}
            className="animate-hero-rise-sm anim-delay-800 mt-8 h-12 px-10 text-lg font-bold rounded-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg transition-all duration-300"
          >
            Book a Ride
          </Button>
        </div>
      </div>

      <ContactChoiceModal open={contactOpen} onOpenChange={setContactOpen} />

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNextSection}
        className="animate-scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 z-20 cursor-pointer group"
        aria-label="Scroll to next section"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/80 text-sm font-light tracking-wider">SCROLL</span>
          <ChevronDown className="w-8 h-8 text-teal-400 group-hover:text-teal-300 transition-colors" />
        </div>
      </button>
    </section>
  );
};

export default HeroSection;
