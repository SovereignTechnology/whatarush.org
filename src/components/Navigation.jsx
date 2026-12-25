import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { PHONE_TEL, whatsappUrl } from '@/lib/contact';
import { cn } from '@/lib/utils';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // The page can load already scrolled (reload, #section link).
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `#${sectionId}`);
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', sectionId: 'home' },
    { name: 'Horses', sectionId: 'horse-riding' },
    { name: 'Services', sectionId: 'services' },
    { name: 'Gallery', sectionId: 'horse-gallery' },
    { name: 'Owners', sectionId: 'meet-the-owners' },
    { name: 'Rental', sectionId: 'available-units' }
  ];

  // White on the dark hero, teal on white everywhere else.
  const solid = isScrolled || isMobileMenuOpen;
  const linkColor = solid ? 'text-teal-700 hover:text-teal-900' : 'text-white hover:text-teal-200';

  return (
    <nav
      className={`animate-nav-slide-down fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        solid ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, 'home')}
            className={cn('text-2xl font-bold transition-colors duration-300', linkColor)}
          >
            House of Grace
          </a>

          {/* Desktop Navigation (shown at xl+: below that the row can't fit the
              nav links plus both the Call and WhatsApp pills, so we use the
              hamburger menu instead) */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.sectionId}`}
                onClick={(e) => scrollToSection(e, link.sectionId)}
                className={cn('font-medium transition-colors duration-300', linkColor)}
              >
                {link.name}
              </a>
            ))}
            
            <div className="flex items-center gap-2">
              <Button
                asChild
                className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-semibold px-5 py-2 rounded-full transition-all duration-300"
              >
                <a href={PHONE_TEL} className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call
                </a>
              </Button>
              <Button
                asChild
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-full transition-all duration-300"
              >
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <WhatsAppIcon className="w-5 h-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn('xl:hidden p-2 rounded-lg transition-colors duration-300', linkColor)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className="animate-mobile-menu-in xl:hidden mt-4 py-4 border-t border-gray-200"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.sectionId}`}
                  onClick={(e) => scrollToSection(e, link.sectionId)}
                  className={cn('font-medium text-lg py-2 transition-colors', linkColor)}
                >
                  {link.name}
                </a>
              ))}
              
              <Button
                asChild
                className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-semibold py-2 rounded-full w-full"
              >
                <a href={PHONE_TEL} className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call Us
                </a>
              </Button>

              <Button
                asChild
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-full w-full"
              >
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                  <WhatsAppIcon className="w-5 h-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;