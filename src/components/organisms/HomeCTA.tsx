import React from 'react';
import Link from 'next/link';

export const HomeCTA = () => {
  return (
    <section className="py-20 bg-[#020B1A] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-heading font-semibold text-white mb-6 tracking-tight">
          Pronto para construir uma infraestrutura blindada contra falhas?
        </h2>
        <p className="text-lg text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
          Nossos arquitetos de soluções estão prontos para avaliar seu cenário. Retornamos em até 1 dia útil para entender a necessidade da sua empresa e propor o escopo adequado.
        </p>
        <Link
          href="/contato/"
          className="bg-[#00D4FF] text-[#020B1A] font-bold py-4 px-10 rounded-xl hover:bg-cyan-400 hover:-translate-y-0.5 transition-all duration-300 shadow-xl shadow-[#00D4FF]/10 inline-block text-[15px]"
        >
          Solicitar uma avaliação
        </Link>
      </div>
    </section>
  );
};
