import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Mihai Georgescu',
      location: 'București, Romania',
      rating: 5,
      text: '4DETAILING a transformat complet BMW-ul meu. Polish-ul în 2 pași și ceramica pe caroserie sunt incredibile. Chiar de la zgârieturi la WOW!',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      name: 'Ana Popescu',
      location: 'București, Romania',
      rating: 5,
      text: 'Retapițarea plafonului și ceramica pe piele au făcut interiorul să arate ca nou. Atenția la detalii este impresionantă. Recomand cu încredere!',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      name: 'Cristian Marinescu',
      location: 'București, Romania',
      rating: 5,
      text: 'Revopsitul scaunului șofer a fost perfect executat. Echipa de la 4DETAILING sunt adevărați profesioniști. Rezultatul a depășit așteptările!',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-600 via-gray-500 to-gray-600 section-divider">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="section-header text-center text-gray-800">Testimoniale</div>
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Ce spun <span className="text-yellow-600">clienții noștri</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-800 max-w-3xl mx-auto px-2 enhanced-readability-medium">
            Nu ne lua doar pe cuvânt. Iată impresiile celor care ne-au ales și au rămas pe deplin mulțumiți.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-8 sm:mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group premium-card p-6 sm:p-8 rounded-3xl border border-gray-300 hover:border-yellow-500/50 premium-shadow hover:shadow-yellow-500/20 transition-all duration-300 relative hover:transform hover:scale-[1.02]"
            >
              {/* Profile Section */}
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="relative">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-gray-300"
                  />
                  {testimonial.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-yellow-400 rounded-full"></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="ml-3 sm:ml-4">
                  <h4 className="text-gray-900 group-hover:text-yellow-600 font-bold text-base sm:text-lg transition-colors duration-300">{testimonial.name}</h4>
                  <p className="text-gray-600 text-xs sm:text-sm">{testimonial.location}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4 sm:mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current group-hover:text-yellow-600 transition-colors duration-300" />
                ))}
              </div>

              {/* Testimonial Text */}
              <div className="relative">
                <p className="text-gray-700 group-hover:text-gray-800 enhanced-readability italic transition-colors duration-300 text-sm sm:text-base">
                  "{testimonial.text}"
                </p>
                {/* Decorative quote marks */}
                <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 text-4xl sm:text-6xl text-gray-300 group-hover:text-yellow-500/30 font-serif leading-none select-none pointer-events-none transition-colors duration-300">
                  "
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Section */}
        <div className="text-center">
          <div className="inline-flex items-center premium-card px-4 sm:px-8 py-3 sm:py-4 rounded-2xl border border-gray-300 hover:border-yellow-500/30 transition-all duration-300">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
              {/* Google Logo */}
              <div className="flex items-center space-x-2">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                  alt="Google"
                  className="w-6 h-6 sm:w-8 sm:h-8"
                />
                <span className="text-gray-900 font-semibold text-sm sm:text-base">Google Reviews</span>
              </div>
              
              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <span className="text-gray-900 font-bold text-lg sm:text-xl">5.0</span>
                <span className="text-gray-600 text-sm sm:text-base">(50+ reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;