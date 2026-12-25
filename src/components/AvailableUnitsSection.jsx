import React from 'react';
import Reveal from '@/components/Reveal';
import RentalUnitCard from './RentalUnitCard';
import PropertyGallery from './PropertyGallery';

const AvailableUnitsSection = () => {
  return (
    <section id="available-units" className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-700 bg-clip-text text-transparent">
            The Cowboy Casita
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your perfect beachfront casita in La Libertad, El Salvador
          </p>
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
    </section>
  );
};

export default AvailableUnitsSection;
