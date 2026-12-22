import React from 'react';
import Link from 'next/link';

export const ServiceDetailHero = () => {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 bg-[#020B1A] overflow-hidden">
      {/* Efeitos de Luz de Fundo */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-[#00D4FF]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <Link href="/servicos" className="inline-flex items-center text-[#00D4FF] hover:text-white transition-colors text-sm font-bold tracking-widest uppercase mb-8">
            &larr; Voltar para Serviços
          </Link>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Cloud Computing <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-blue-500">
              Alta Performance e Segurança.
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Leve sua infraestrutura para a nuvem com segurança, desempenho e escalabilidade. Reduza custos físicos e prepare sua empresa para crescer sem limitações tecnológicas.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link 
              href="#cotacao" 
              className="bg-[#00D4FF] text-[#020B1A] font-bold py-4 px-8 rounded-lg hover:bg-cyan-400 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#00D4FF]/20"
            >
              Fazer uma Cotação
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};