import React, { useState } from 'react';
import Reveal from '@/components/Reveal';
import { Bed, Bath, Waves, MapPin, DollarSign, Wifi, Zap, Home, Bitcoin, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ContactChoiceModal from '@/components/ContactChoiceModal';
import { WA_MESSAGES } from '@/lib/contact';

const RentalUnitCard = () => {
  const [contactOpen, setContactOpen] = useState(false);

  const features = [
    { icon: Bed, text: '1 Bedroom' },
    { icon: Bath, text: '1 Bathroom' },
    { icon: MapPin, text: 'Beachfront - La Libertad' },
    { icon: Waves, text: 'Pool' },
    { icon: Home, text: 'Fully Furnished' },
    { icon: DollarSign, text: 'American Standard' },
    { icon: Wifi, text: 'Starlink Internet Included' },
    { icon: Zap, text: 'Utilities Included for Short-Term Stays' },
  ];

  const pricing = [
    { label: 'By the night', price: '$250.00 USD' },
    { label: 'By the week', price: '$1,500.00 USD' },
    { label: 'By the month', price: '$3,700.00 USD' },
  ];

  const paymentMethods = [
    { icon: Banknote, text: 'Cash' },
    { icon: Bitcoin, text: 'Bitcoin' },
  ];

  return (
    <Reveal className="bg-white rounded-xl shadow-lg p-8 h-full w-full">
      {/* Short Term Pricing */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Short Term</p>
        <div className="space-y-3 bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4">
          {pricing.map((tier) => (
            <div key={tier.label} className="flex justify-between items-baseline">
              <span className="text-gray-600">{tier.label}</span>
              <span className="text-lg font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                {tier.price}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Long Term Pricing */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Long Term</p>
        <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4">
          <div className="flex justify-between items-baseline">
            <span className="text-gray-600">1 Year Lease</span>
            <span className="text-lg font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              $1,500.00 USD / month
            </span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">We accept:</p>
        <div className="flex gap-4">
          {paymentMethods.map((method) => (
            <div key={method.text} className="flex items-center gap-1.5">
              <method.icon className="w-4 h-4 text-teal-600" />
              <span className="text-sm font-medium text-gray-700">{method.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-8">
        {features.map((feature) => (
          <div key={feature.text} className="flex items-center gap-3 text-gray-700">
            <feature.icon className="w-5 h-5 flex-shrink-0 text-teal-600" />
            <span>{feature.text}</span>
          </div>
        ))}
      </div>

      {/* Electricity note */}
      <div className="mb-8 bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-start gap-2">
          <Zap className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-700">Short-term stays</span> — electricity included in nightly &amp; weekly rates.
            <br />
            <span className="font-semibold text-gray-700">Long-term lease</span> — electricity billed separately based on usage.
          </p>
        </div>
      </div>

      <div className="border-t pt-6 mb-6">
        <p className="text-gray-600 mb-2">Contact:</p>
        <p className="text-xl font-semibold text-gray-800">Shawn Burke</p>
      </div>

      <Button
        onClick={() => setContactOpen(true)}
        className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-300"
      >
        Contact for Details
      </Button>

      <ContactChoiceModal
        open={contactOpen}
        onOpenChange={setContactOpen}
        whatsappMessage={WA_MESSAGES.palapa}
      />
    </Reveal>
  );
};

export default RentalUnitCard;
