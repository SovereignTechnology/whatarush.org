import React from 'react';
import { Button } from '@/components/ui/button';
import Reveal from '@/components/Reveal';
import ResponsiveImage from '@/components/ResponsiveImage';

const HorseCard = ({ name, image, story, onLearnMore }) => {
  return (
    <Reveal className="group">
      <div onClick={onLearnMore} className="cursor-pointer bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:scale-105">
        <div className="relative overflow-hidden h-[300px]">
          <ResponsiveImage
            src={image}
            alt={`${name} - Beautiful horse at What A Rush Riding Stables`}
            sizes="(max-width: 768px) 100vw, 400px"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-3 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            {name}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-4 line-clamp-4">
            {story}
          </p>

          <Button
            onClick={onLearnMore}
            className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Meet {name}
          </Button>
        </div>
      </div>
    </Reveal>
  );
};

export default HorseCard;
