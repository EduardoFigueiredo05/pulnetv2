import React from 'react';
import Link from 'next/link';

export const HomeAbout = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Lado da Imagem / Visualização Abstrata */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-100 to-[#00D4FF]/20 rounded-3xl transform -rotate-3 scale-105"></div>
            <div className="bg-[#020B1A] rounded-3xl p-10 relative z-10 shadow-2xl border border-slate-800 flex flex-col justify-center h-full min-h-[400px]">
              <div className="space-y-6">
                <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                  <span className="text-5xl font-heading font-semibold text-[#00D4FF]">24</span>
                  <span className="text-slate-300 font-normal leading-snug">Anos de experiência<br/>da liderança em tecnologia</span>
                </div>
                <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                  <span className="text-5xl font-heading font-semibold text-[#00D4FF]">24/7</span>
                  <span className="text-slate-300 font-normal leading-snug">Monitoramento com<br/>alertas automáticos</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-heading font-semibold text-[#00D4FF]">360°</span>
                  <span className="text-slate-300 font-normal leading-snug">Gestão completa<br/>do seu ambiente</span>
                </div>
              </div>
            </div>
          </div>

          {/* Lado do Texto */}
          <div>
            <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
              Quem Somos
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight leading-tight mb-6">
              A inteligência por trás da operação de empresas que não podem parar.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Nós entendemos que a tecnologia não é apenas um departamento; é a espinha dorsal do seu negócio. Quando a TI falha, a sua empresa perde dinheiro.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              A Pulnet atua como sua parceira tecnológica estratégica. Eliminamos os gargalos operacionais, modernizamos sua infraestrutura e protegemos seus dados para que sua diretoria possa focar exclusivamente no crescimento e na escala.
            </p>

            <Link href="/sobre/" className="text-sky-700 font-bold text-[15px] hover:underline flex items-center gap-2">
              Conheça nossa história completa
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
              </svg>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};
