import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const transformations = [
    {
      before: 'images/before.jpg',
      after: 'images/after.jpg',
      title: 'Detailing Interior Complet',
      description: 'Ceramică pe piele, polish trimuri interioare și retapițare plafon pentru aspect premium.'
    },
    {
      before: '',
      after: '',
      title: 'Polish Exterior în 2 Pași' ,
      description: 'Transformare completă cu polish profesional și ceramică pe caroserie pentru luciu impecabil.' 
    },
    {
      before: '',
      after: '',
      title: 'Revopsit Scaun Șofer',
      description: 'Restaurare completă scaun șofer cu materiale premium pentru confort și aspect nou.'
    }
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % transformations.length);
    setSliderPosition(50); // Reset slider position
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + transformations.length) % transformations.length);
    setSliderPosition(50); // Reset slider position
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const currentTransformation = transformations[currentSlide];

  return (
    <section id="gallery" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-black via-gray-900 to-black section-divider">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="section-header text-center">Galeria noastră</div>
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Proiectele <span className="text-yellow-400">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto mb-3 sm:mb-4 px-2 enhanced-readability-medium">
            Descoperă transformările uimitoare - de la zgârieturi la WOW! Fiecare proiect demonstrează cum transformăm imperfecțiunile în perfecțiune.
          </p>
          <p className="text-yellow-400 font-semibold text-sm sm:text-base enhanced-readability">
            Trage cursorul pentru a descoperi transformarea uimitoare
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Before/After Slider */}
          <div 
            ref={containerRef}
            className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none premium-shadow"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Before Image */}
            <div className="absolute inset-0">
              <img 
                src={currentTransformation.before} 
                alt="Before"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-gray-800 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                Inainte
              </div>
            </div>

            {/* After Image */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img 
                src={currentTransformation.after} 
                alt="After"
                className="w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-yellow-500 text-black px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold">
                Dupa
              </div>
            </div>

            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-yellow-400 z-10 pointer-events-none glow-effect"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Handle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 bg-yellow-400 rounded-full border-2 sm:border-4 border-white glow-effect flex items-center justify-center pointer-events-auto cursor-grab active:cursor-grabbing">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 bg-black/70 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 premium-shadow"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-12 sm:h-12 bg-black/70 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 z-20 premium-shadow"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Transformation Info */}
          <div className="text-center mt-6 sm:mt-8">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2">
              {currentTransformation.title}
            </h3>
            <p className="text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base px-2 enhanced-readability">
              {currentTransformation.description}
            </p>

            {/* Slide Indicators */}
            <div className="flex justify-center space-x-2 mb-4">
              {transformations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    setSliderPosition(50);
                  }}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-yellow-400' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <p className="text-gray-500 text-xs sm:text-sm">
              {currentSlide + 1} of {transformations.length}
            </p>

            <div className="mt-6 sm:mt-8">
              <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 glow-effect hover:scale-105">
                Vezi Galerie
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;