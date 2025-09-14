import React from 'react';
import { Car, Sparkles, Shield, Wrench, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'Detailing Exterior',
      description: 'Polish exterior în 2 pași pentru un luciu impecabil. Spălătorie exterior completă cu atenție la fiecare detaliu.',
      features: ['Spălătorie exterior', 'Polish în 2 pași', 'Ceramică pe caroserie', 'Polish faruri'],
      image: 'images/exterior.jpg'
    },
    {
      icon: Sparkles,
      title: 'Detailing Interior',
      description: 'Detailing interior complet cu ceramică pe piele și polish trimuri interioare pentru un aspect premium.',
      features: ['Spălătorie interior', 'Ceramică pe piele', 'Polish trimuri interioare', 'Retapițare plafon'],
      image: 'images/interior.jpg'
    },
    {
      icon: Shield,
      title: 'Ceramică Avansată',
      description: 'Aplicăm ceramică pe caroserie și piele pentru protecție superioară și aspect de lungă durată.',
      features: ['Ceramică pe caroserie', 'Ceramică pe piele', 'Protecție UV', 'Rezistență la zgârieturi'],
      image: 'images/ceramic.jpg'
    },
    {
      icon: Wrench,
      title: 'Servicii Speciale',
      description: 'Revopsit scaun șofer și alte servicii specializate pentru restaurarea completă a interiorului.',
      features: ['Revopsit scaun șofer', 'Retapițare plafon', 'Polish faruri', 'Restaurare interior'],
      image: 'images/paint.jpg'
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-800 car-texture section-divider">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="section-header text-center">Serviciile noastre</div>
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Serviciile <span className="text-yellow-400">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-100 max-w-3xl mx-auto px-2 enhanced-readability-medium">
            De la întreținerea de bază până la transformări complete, oferim servicii profesionale de detailing adaptate nevoilor fiecărui vehicul.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-black/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-600 hover:border-yellow-500/50 premium-shadow hover:shadow-yellow-500/20 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Image Section */}
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Content Section */}
              <div className="p-4 sm:p-6">
                {/* Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 rounded-xl flex items-center justify-center mb-3 sm:mb-4">
                  <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-200 group-hover:text-gray-100 text-sm enhanced-readability mb-4 sm:mb-6 transition-colors">
                  {service.description}
                </p>
                
                {/* Read More Button */}
                <button className="group/btn bg-yellow-500 hover:bg-yellow-400 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 hover:shadow-lg flex items-center space-x-2 w-full justify-center">
                  <span>Afla mai multe</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;