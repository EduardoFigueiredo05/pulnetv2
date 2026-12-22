import React from 'react';
import Link from 'next/link';

// Parceiros exibidos no rodapé do hero (em texto, para manter o visual limpo sobre a imagem).
const heroPartners = ['Microsoft CSP', 'Google Workspace', 'Fortinet', 'Acronis', 'Bitdefender'];

export const HomeHero = () => {
  return (
    <section className="relative min-h-[100svh] lg:min-h-[760px] flex items-center bg-[#020B1A] overflow-hidden">

      {/* Imagem de fundo (versão leve para celular e versão em alta para telas maiores) */}
      <picture className="absolute inset-0 z-0">
        <source media="(min-width: 768px)" srcSet="/images/hero-pulnet-360.jpg" />
        <img
          src="/images/hero-pulnet-360-mobile.jpg"
          alt="Ilustração do ecossistema Pulnet 360°: suporte, nuvem, segurança, Microsoft 365 e infraestrutura integrados"
          className="w-full h-full object-cover object-[72%_center] lg:object-right"
          fetchPriority="high"
        />
      </picture>

      {/* Camadas de transparência para garantir a leitura do texto à esquerda */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#020B1A] from-20% via-[#020B1A]/85 via-45% to-[#020B1A]/0 to-80%"></div>
      <div className="absolute inset-0 z-0 bg-[#020B1A]/55 lg:hidden"></div>
      <div className="absolute inset-x-0 bottom-0 h-40 z-0 bg-gradient-to-t from-[#020B1A] to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00D4FF]/10 rounded-full blur-[140px] pointer-events-none z-0"></div>

      {/* Conteúdo */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-36 pb-20 lg:pt-40 lg:pb-24">
        <div className="max-w-2xl">

          {/* Selo em vidro */}
          <div className="inline-flex items-center gap-2.5 py-1.5 pl-2 pr-4 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md mb-8">
            <span className="relative flex h-2.5 w-2.5 ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D4FF] opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00D4FF]"></span>
            </span>
            <span className="text-[13px] font-medium text-slate-200">Pulnet 360° · Gestão completa de TI</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-heading font-semibold text-white leading-[1.1] mb-6 tracking-tight">
            A infraestrutura de TI que sua empresa precisa para crescer,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9BE8FF] via-[#5CD6FF] to-[#00D4FF]">
              sem as dores de cabeça do dia a dia.
            </span>
          </h1>

          <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-xl">
            Gestão de TI, segurança, backup, nuvem e Microsoft 365 ou Google Workspace com um único parceiro, do helpdesk à infraestrutura.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contato/"
              className="bg-white text-[#020B1A] font-bold py-3.5 px-7 rounded-xl hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-300 shadow-lg shadow-black/20 text-[15px]"
            >
              Falar com um especialista
            </Link>
            <Link
              href="#servicos"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md text-white font-semibold py-3.5 px-7 rounded-xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 text-[15px]"
            >
              Conhecer nossos pilares
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>

          {/* Parceiros oficiais */}
          <div className="mt-16">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-4">Parceiros oficiais</p>
            <div className="flex flex-wrap items-center gap-2.5">
              {heroPartners.map((name) => (
                <span
                  key={name}
                  className="py-1.5 px-3.5 rounded-lg bg-white/[0.05] border border-white/10 backdrop-blur-md text-[13px] font-semibold text-slate-200"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
