import React from 'react';
import { Shield, Leaf, Award, Users } from 'lucide-react';

const WhyZett = () => {
  const features = [
    {
      icon: Shield,
      title: 'Rezultat garantat',
      description: 'Luciu impecabil și atenție la detalii în fiecare proiect. Transformăm imperfecțiunile în perfecțiune.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Leaf,
      title: 'Ceramică avansată',
      description: 'Aplicăm ceramică pe piele și caroserie pentru protecție de lungă durată și aspect impecabil.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Users,
      title: 'Servicii complete',
      description: 'De la detailing interior/exterior la retapițare plafon și revopsit scaun șofer - totul într-un singur loc.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Award,
      title: 'Locație centrală în București',
      description: 'Str. Someș Nr. 2C, București - ușor accesibil pentru toți clienții din capitală.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-900 via-slate-800 to-gray-900 metallic-texture section-divider">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="section-header text-center">De ce să ne alegi</div>
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            De ce <span className="text-yellow-400">4DETAILING?</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto px-2 enhanced-readability-medium">
            Transformăm fiecare vehicul cu pasiune și profesionalism. Folosim tehnici avansate și produse premium pentru rezultate care depășesc așteptările.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Video Section - Left Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl premium-shadow">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[250px] sm:h-[350px] lg:h-[500px] object-cover pointer-events-none"
                style={{ pointerEvents: 'none' }}
              >
                <source src="videos/why.mp4" type="video/mp4" />
                {/* Fallback image if video doesn't load */}
                <div className="w-full h-[250px] sm:h-[350px] lg:h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 sm:w-10 sm:h-10 text-black" />
                    </div>
                    <p className="text-white text-base sm:text-lg">Detailing Auto Profesional</p>
                  </div>
                </div>
              </video>
              
              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              
              {/* Decorative elements */}
              <div className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-6 h-6 sm:w-8 sm:h-8 bg-yellow-400 rounded-full opacity-80"></div>
              <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-8 h-8 sm:w-12 sm:h-12 bg-yellow-400/60 rounded-full opacity-60"></div>
            </div>
          </div>

          {/* Features Section - Right Side */}
          <div className="space-y-4 sm:space-y-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-black/40 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-gray-700 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-500 hover:bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-yellow-500/25 transition-all duration-300">
                    <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-200 group-hover:text-gray-100 enhanced-readability text-sm sm:text-base transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyZett;