import Reveal from '@/components/Reveal';
import ResponsiveImage from '@/components/ResponsiveImage';

const MeetTheOwners = () => {
  return (
    <section id="meet-the-owners" className="py-16 px-4 bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-700 bg-clip-text text-transparent">
            Meet the Owners
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Shawn and D'Arcy Burke with over 30 years of Horsemanship Experience and Training
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <Reveal className="rounded-2xl overflow-hidden shadow-xl">
            <ResponsiveImage
              src="/images/owners/shawn&Darcy.jpeg"
              alt="Shawn and D'Arcy"
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="w-full h-[464px] object-cover object-top"
            />
          </Reveal>

          <Reveal className="rounded-2xl overflow-hidden shadow-xl">
            <ResponsiveImage
              src="/images/owners/cowboyandcowgirl.jpeg"
              alt="Shawn and D'Arcy — Cowboy and Cowgirl"
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="w-full h-[464px] object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MeetTheOwners;
