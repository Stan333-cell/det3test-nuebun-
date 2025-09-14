import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Ce servicii oferă 4DETAILING?',
      answer: 'Oferim detailing interior/exterior complet, polish exterior în 2 pași, polish faruri, retapițare plafon, spălătorie interior/exterior, ceramică pe piele și caroserie, revopsit scaun șofer și polish trimuri interioare.'
    },
    {
      question: 'Unde vă aflați și cum pot programa?',
      answer: 'Ne găsești pe Str. Someș Nr. 2C, București. Pentru programare, sună la 0757063376 sau trimite DM. Suntem ușor accesibili din toată capitala.'
    },
    {
      question: 'Ce înseamnă "de la zgârieturi la WOW"?',
      answer: 'Transformăm imperfecțiunile în perfecțiune! Prin polish-ul nostru în 2 pași și aplicarea ceramicii, eliminăm zgârieturile și imperfecțiunile, oferind un luciu impecabil care te va uimi.'
    },
    {
      question: 'Cât costă serviciile și cât durează?',
      answer: 'Pachetele noastre încep de la 150 RON (Bronze - 2-3 ore), 250 RON (Silver - 4-5 ore) și 400 RON (Gold - 6-8 ore). Toate includ rezultat garantat și atenție maximă la detalii.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-800 via-slate-700 to-slate-800 section-divider">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="section-header text-center">Întrebări frecvente</div>
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Întrebări <span className="text-yellow-400">frecvente</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 px-2 enhanced-readability-medium">
              Găsește răspunsurile la cele mai comune întrebări legate de serviciile și procesul nostru de detailing.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-slate-900/60 backdrop-blur-sm border border-slate-600 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300 premium-shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 text-left flex items-center justify-between hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-yellow-400 font-bold text-xs sm:text-sm">Q</span>
                    </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4">
                    {faq.question}
                  </h3>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-5 lg:pb-6">
                    <div className="border-t border-slate-600 pt-4 sm:pt-5 lg:pt-6">
                      <div className="flex items-start space-x-3 sm:space-x-4">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 bg-yellow-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-yellow-400 font-bold text-xs sm:text-sm">A</span>
                        </div>
                      <p className="text-gray-200 enhanced-readability text-sm sm:text-base flex-1">
                        {faq.answer}
                      </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <p className="text-gray-300 mb-4 text-sm sm:text-base enhanced-readability">Mai ai si alte intrebari?</p>
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold transition-all duration-300 glow-effect hover:scale-105">
              Contactează-ne
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;