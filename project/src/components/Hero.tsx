import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
  {/* Background Video */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover z-0"
  >
    <source src="videos/hero.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Enhanced Overlay with gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/80 z-10"></div>

  {/* Animated Elements on top of video */}
  <div className="absolute inset-0 opacity-20 z-10">
    <div className="absolute top-1/4 left-1/4 w-16 h-16 sm:w-32 sm:h-32 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-1/3 right-1/4 w-24 h-24 sm:w-48 sm:h-48 bg-yellow-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            De la zgârieturi la
            <span className="block text-yellow-400">WOW!</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 sm:mb-12 max-w-2xl mx-auto enhanced-readability-medium px-2">
            Am transformat imperfecțiunile în perfecțiune. Luciu impecabil, atenție la detalii și rezultat garantat!
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <button className="group bg-yellow-500 hover:bg-yellow-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 glow-effect hover:scale-105 flex items-center space-x-2 w-full sm:w-auto justify-center">
            <span>Ofertă Gratuită</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="group border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center">
            <Play className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Vezi Servicii</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-gray-400 rounded-full mt-1 sm:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;