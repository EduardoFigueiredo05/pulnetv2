import React from 'react';

export const AboutMVV = () => {
  return (
    <section id="nossa-essencia" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-[#00D4FF]/10 text-sky-700 text-xs font-bold tracking-widest uppercase mb-4">
            Nossa Essência
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            O que nos move e nos guia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card Missão */}
          <div className="bg-[#020B1A] rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-slate-200">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-[#00D4FF] opacity-5 blur-2xl group-hover:opacity-20 transition-opacity duration-300"></div>
            <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-8 border border-slate-700">
              <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Missão</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Nossa missão é liderar e fortalecer o setor de tecnologia da informação das empresas, oferecendo soluções de alto valor agregado, enquanto nos comprometemos com a satisfação plena de nossos clientes e buscamos proporcionar uma vantagem competitiva no mercado.
            </p>
          </div>

          {/* Card Visão */}
          <div className="bg-[#020B1A] rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-slate-200">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-[#00D4FF] opacity-5 blur-2xl group-hover:opacity-20 transition-opacity duration-300"></div>
            <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-8 border border-slate-700">
              <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Visão</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Nossa visão é estabelecer-nos como uma referência nacional no mercado corporativo, destacando-nos pela excelência e eficácia em soluções de TI. Buscamos impulsionar o crescimento e os resultados de nossos clientes por meio de soluções rentáveis e inovadoras, ao mesmo tempo em que nos comprometemos com a responsabilidade social e ambiental.
            </p>
          </div>

          {/* Card Valores */}
          <div className="bg-[#020B1A] rounded-3xl p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-slate-200">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-[#00D4FF] opacity-5 blur-2xl group-hover:opacity-20 transition-opacity duration-300"></div>
            <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-8 border border-slate-700">
              <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Valores</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Nosso comprometimento com os princípios éticos, excelência, integridade, profissionalismo, honestidade, criatividade e valorização do ser humano é a base sólida sobre a qual construímos nossa empresa, guiando-nos em cada interação e decisão.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};