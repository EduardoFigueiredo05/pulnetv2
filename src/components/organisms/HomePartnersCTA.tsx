import React from 'react';
import Link from 'next/link';
import { partners } from '@/data/solutions';
import { BrandLogo } from '@/components/atoms/BrandLogo';

// Seção da home que leva à página /parceiros.
export const HomePartnersCTA = () => {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">

          {/* Texto e botão */}
          <div className="lg:col-span-2">
            <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
              Parceiros oficiais
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight mb-6">
              Conheça os parceiros da Pulnet
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Trabalhamos com os principais fabricantes do mercado como parceiros oficiais. Isso garante licenças originais,
              acesso ao suporte do fabricante e uma equipe que conhece de perto as soluções que implanta.
            </p>
            <Link
              href="/parceiros/"
              className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-sky-700 hover:-translate-y-0.5 transition-all duration-300 shadow-sm text-[15px]"
            >
              Ver todos os parceiros
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>

          {/* Grade de logos */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {partners.map((p) => (
              <Link
                key={p.name}
                href="/parceiros/"
                aria-label={`${p.name}: ${p.partnership}`}
                className="group bg-white border border-slate-200 rounded-2xl h-28 px-5 flex items-center justify-center hover:border-brand-accent hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <BrandLogo
                  name={p.name}
                  logo={p.logo}
                  logoText={p.logoText}
                  heightClass="h-9"
                  textClass="text-sm leading-tight"
                  maxWidthClass="max-w-full"
                  className="grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100 transition-all duration-300"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
