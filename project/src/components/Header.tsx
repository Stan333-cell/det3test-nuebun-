import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-sm premium-shadow' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            className="flex items-center space-x-3 hover:opacity-80 transition-all duration-300 cursor-pointer hover:scale-105"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="logo.png" 
                alt="4DETAILING Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <a href="#about" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium text-sm xl:text-base hover:scale-105">Despre</a>
            <a href="#services" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium text-sm xl:text-base hover:scale-105">Servicii</a>
            <a href="#gallery" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium text-sm xl:text-base hover:scale-105">Galerie</a>
            <a href="#contact" className="text-white hover:text-yellow-400 transition-all duration-300 font-medium text-sm xl:text-base hover:scale-105">Contact</a>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden xl:flex items-center space-x-6">
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 lg:px-6 py-2 rounded-lg font-semibold text-sm lg:text-base transition-all duration-300 glow-effect hover:scale-105">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white p-2 -mr-2 hover:scale-110 transition-transform duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-800 bg-black/90 backdrop-blur-sm rounded-b-lg">
            <nav className="flex flex-col space-y-3 mt-4">
              <a 
                href="#about" 
                className="text-white hover:text-yellow-400 transition-colors py-2 text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Despre
              </a>
              <a 
                href="#services" 
                className="text-white hover:text-yellow-400 transition-colors py-2 text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Servicii
              </a>
              <a 
                href="#gallery" 
                className="text-white hover:text-yellow-400 transition-colors py-2 text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Galerie
              </a>
              <a 
                href="#contact" 
                className="text-white hover:text-yellow-400 transition-colors py-2 text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold transition-all duration-300 w-full mt-6 glow-effect">
                Programare
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;