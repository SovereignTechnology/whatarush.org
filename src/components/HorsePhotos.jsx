import React, { useEffect, useState } from 'react';
import ResponsiveImage from '@/components/ResponsiveImage';
import { preloadImage } from '@/lib/utils';

const PHOTO_SIZES = '(max-width: 768px) 100vw, 672px';
const PHOTO_MS = 5000;

// One horse's photos, crossfading in turn. The new photo fades in on top of the
// previous one, which stays opaque underneath, so the frame is never empty.
const HorsePhotos = ({ name, images }) => {
  const [{ current, previous }, setPhoto] = useState({ current: 0, previous: null });

  useEffect(() => {
    if (images.length < 2) return undefined;
    preloadImage(images[(current + 1) % images.length], PHOTO_SIZES);
    const timer = setTimeout(() => {
      setPhoto({ current: (current + 1) % images.length, previous: current });
    }, PHOTO_MS);
    return () => clearTimeout(timer);
  }, [images, current]);

  return [previous, current].filter((i) => i !== null).map((i) => (
    <div
      key={i}
      className={`absolute inset-0 ${i === current && previous !== null ? 'z-[1] animate-photo-in' : ''}`}
    >
      <ResponsiveImage
        src={images[i]}
        alt={i === current ? `${name} - Beautiful horse at What A Rush Riding Stables` : ''}
        sizes={PHOTO_SIZES}
        className="w-full h-full object-cover"
      />
    </div>
  ));
};

export default HorsePhotos;
