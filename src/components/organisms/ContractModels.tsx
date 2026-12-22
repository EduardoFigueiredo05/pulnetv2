import React from 'react';
import Link from 'next/link';
import { contractModels } from '@/data/solutions';

export const ContractModels = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
            Modelos de Negócio
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight">
            A flexibilidade que o seu caixa precisa
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {contractModels.map((model) =>
            model.highlight ? (
              <div key={model.id} className="bg-[#020B1A] p-8 md:p-10 rounded-[2rem] relative overflow-hidden flex flex-col justify-between border border-cyan-950">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#00D4FF]/5 rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <div className="inline-block bg-[#00D4FF]/10 text-[#00D4FF] text-xs font-bold px-3 py-1 rounded-full mb-4">
                    RECOMENDADO
                  </div>
                  <h3 className="text-2xl font-heading font-semibold text-white mb-4">{model.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-[15px]">{model.description}</p>
                </div>
                <div className="mt-8 relative z-10">
                  <Link href={model.href} className="bg-[#00D4FF] text-[#020B1A] font-bold py-3 px-6 rounded-xl hover:bg-cyan-400 transition-all inline-block text-sm">
                    {model.linkText}
                  </Link>
                </div>
              </div>
            ) : (
              <div key={model.id} className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-100 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-slate-900 mb-4">{model.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-[15px]">{model.description}</p>
                </div>
                <div className="mt-8">
                  <Link href={model.href} className="text-sky-700 font-bold text-sm hover:underline flex items-center gap-1">
                    {model.linkText} &rarr;
                  </Link>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
