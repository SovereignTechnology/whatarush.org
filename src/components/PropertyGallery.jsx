import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ResponsiveImage from '@/components/ResponsiveImage';
import { srcSet } from '@/lib/utils';

const images = [
  { src: '/images/property/outside view2.jpeg', label: 'Outside View' },
  { src: '/images/property/outside view3.jpeg', label: 'Outside View' },
  { src: '/images/property/pool.jpeg', label: 'Pool' },
  { src: '/images/property/outside view1.jpeg', label: 'Outside View' },
  { src: '/images/property/5beach view.jpeg', label: 'Beach View' },
  { src: '/images/property/Kitchen and living room area3.jpeg', label: 'Kitchen & Living Room' },
  { src: '/images/property/bedroom.jpeg', label: 'Bedroom' },
  { src: '/images/property/Kitchen and living room area2.jpeg', label: 'Kitchen & Living Room' },
  { src: '/images/property/bedroom lounge area5.jpeg', label: 'Bedroom Lounge Area' },
  { src: '/images/property/bathroom2.jpeg', label: 'Bathroom' },
  // The rest open from the "+N more" tile.
  { src: '/images/property/main photo.jpeg', label: 'Main Photo' },
  { src: '/images/property/outside view4.jpeg', label: 'Outside View' },
  { src: '/images/property/Kitchen and living room area1.jpeg', label: 'Kitchen & Living Room' },
  { src: '/images/property/Kitchen and living room area4.jpeg', label: 'Kitchen & Living Room' },
  { src: '/images/property/Kitchen and living room area5.jpeg', label: 'Kitchen & Living Room' },
  { src: '/images/property/stairs to bedroom.jpeg', label: 'Stairs to Bedroom' },
  { src: '/images/property/beedroom beach view.jpeg', label: 'Bedroom Beach View' },
  { src: '/images/property/bedroom lounge area1.jpeg', label: 'Bedroom Lounge Area' },
  { src: '/images/property/bedroom lounge area2.jpeg', label: 'Bedroom Lounge Area' },
  { src: '/images/property/bedroom lounge area3.jpeg', label: 'Bedroom Lounge Area' },
  { src: '/images/property/bedroom lounge area4.jpeg', label: 'Bedroom Lounge Area' },
  { src: '/images/property/bathroom1.jpeg', label: 'Bathroom' },
  { src: '/images/property/1beach view.jpeg', label: 'Beach View' },
  { src: '/images/property/2beach view.jpeg', label: 'Beach View' },
  { src: '/images/property/3beach view.jpeg', label: 'Beach View' },
  { src: '/images/property/4beach view.jpeg', label: 'Beach View' },
];

// The grid shows the first 10. The two tall tiles take two rows each, so they
// fill 12 cells: 3x4 on wide screens, 2x6 on phones, with no gap at the end.
const GRID_COUNT = 10;
const TALL = new Set([0, 7]);

const PropertyGallery = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [fullscreen, setFullscreen] = useState(null);
  const touchStartX = useRef(null);

  const goPrev = () => {
    setFullscreen((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goNext = () => {
    setFullscreen((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diff) > 50) (diff > 0 ? goNext : goPrev)();
  };

  return (
    <>
      <div className="h-full rounded-xl bg-white shadow-lg p-3">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:h-full lg:grid-rows-4">
          {images.slice(0, GRID_COUNT).map((image, index) => (
            <div
              key={index}
              className={`cv-item relative overflow-hidden rounded-lg cursor-pointer ${
                TALL.has(index) ? 'row-span-2' : 'aspect-square lg:aspect-auto'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setFullscreen(index)}
            >
              <div className="absolute inset-0">
                <ResponsiveImage
                  src={image.src}
                  alt={`${image.label} at House of Grace beachfront property`}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white font-semibold text-sm md:text-base">{image.label}</p>
                </div>
              </div>

              {index === GRID_COUNT - 1 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <p className="text-white font-bold text-lg md:text-xl">+{images.length - GRID_COUNT} more</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen overlay */}
      {fullscreen !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          onClick={() => setFullscreen(null)}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
          onTouchEnd={handleTouchEnd}
        >
          <button
            onClick={() => setFullscreen(null)}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors text-white"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/70 text-sm z-10">
            {fullscreen + 1} / {images.length} — {images[fullscreen].label}
          </p>

          <div className="w-full h-full flex items-center justify-center overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait">
              <motion.img
                key={fullscreen}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                src={images[fullscreen].src}
                srcSet={srcSet(images[fullscreen].src, 'webp')}
                sizes="100vw"
                alt={images[fullscreen].label}
                className="max-w-full max-h-full object-contain cursor-pointer"
                onClick={() => setFullscreen(null)}
              />
            </AnimatePresence>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors text-white"
            aria-label="Previous"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 transition-colors text-white"
            aria-label="Next"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      )}
    </>
  );
};

export default PropertyGallery;
