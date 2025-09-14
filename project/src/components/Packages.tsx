import React from 'react';
import { Check, Star } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Bronze',
      price: 'X',
      duration: '2-3 ore',
      description: 'Pachet de bază pentru întreținerea regulată a vehiculului.',
      features: [
        'Spălare manuală exterior',
        'Spălătorie interior',
        'Curățare geamuri',
        'Polish faruri',
        'Curățare basic trimuri'
      ],
      popular: false
    },
    {
      name: 'Silver',
      price: 'X',
      duration: '4-5 ore',
      description: 'Detailing complet cu servicii avansate de protecție.',
      features: [
        'Tot ce include Bronze',
        'Polish exterior',
        'Detailing interior complet',
        'Polish trimuri interioare',
        'Ceramică pe piele'
      ],
      popular: false
    },
    {
      name: 'Gold',
      price: 'X',
      duration: '6-8 ore',
      description: 'Pachet premium cu toate serviciile și protecție maximă.',
      features: [
        'Tot ce include Silver',
        'Ceramică pe caroserie',
        'Retapițare plafon',
        'Revopsit scaun șofer',
        'Polish faruri premium',
        'Garanție rezultat'
      ],
      popular: true
    }
  ];

  return (
    <section id="packages" className="py-12 sm:py-16 lg:py-20 bg-black section-divider">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="section-header text-center">Pachetele noastre</div>
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Pachetele <span className="text-yellow-400">Noastre</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto px-2 enhanced-readability-medium">
            Toate pachetele includ produse premium și rezultat garantat. Contactează-ne pentru programare la 0757063376.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl p-6 sm:p-8 border transition-all duration-300 hover:transform hover:scale-105 ${
                pkg.popular 
                  ? 'premium-card border-yellow-500 glow-effect text-gray-900' 
                  : 'premium-card border-gray-300 hover:border-yellow-500/50 text-gray-900 premium-shadow'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-yellow-500 text-black px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold flex items-center space-x-1">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                    <span>Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${pkg.popular ? 'text-yellow-600' : 'text-gray-900'}`}>
                  {pkg.name}
                </h3>
                <div className="mb-4">
                  <span className="text-3xl sm:text-4xl font-bold text-gray-900">{pkg.price}</span>
                  <span className="text-gray-600 ml-1">RON</span>
                </div>
                <p className="text-gray-600 text-xs sm:text-sm mb-2">{pkg.duration}</p>
                <p className="text-gray-700 text-sm sm:text-base enhanced-readability">{pkg.description}</p>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm sm:text-base enhanced-readability">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 ${
                pkg.popular
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-black glow-effect'
                  : 'border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-black'
              }`}>
                Alege {pkg.name}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-gray-300 mb-4 enhanced-readability">Vrei ceva personalizat?</p>
          <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold transition-all duration-300 glow-effect hover:scale-105">
            Contactează-ne
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;