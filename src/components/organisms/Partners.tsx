import React from 'react';
import { partnerLogos } from '@/data/solutions';

export const Partners = () => {
  // Lista vinda de src/data/solutions.ts (parceiros da v5 + PRT Soluções).
  // Parceiros sem arquivo de logo aparecem como texto até a imagem ser incluída.
  const partners = partnerLogos;

  // Duplicamos a lista para que a animação possa rodar infinitamente sem espaços em branco
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-12 bg-white border-y border-slate-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Tecnologias e Parceiros Estratégicos
        </p>
        <div className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 bg-brand-accent/5 border border-brand-accent/15 rounded-full px-4 py-1.5">
            <span className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
              <span className="bg-red-500 rounded-[1px]"></span>
              <span className="bg-green-500 rounded-[1px]"></span>
              <span className="bg-blue-500 rounded-[1px]"></span>
              <span className="bg-amber-400 rounded-[1px]"></span>
            </span>
            <span className="text-brand-accent-hover font-heading font-semibold text-xs">
              Parceiro Microsoft CSP e Google Workspace
            </span>
          </span>
        </div>
      </div>
      
      {/* Container principal do Carrossel com posição relativa */}
      <div className="relative w-full max-w-7xl mx-auto flex items-center">
        
        {/* Sombras laterais para efeito de "Fade in/out" (Gradiente) */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Faixa animada - Aplica o efeito grayscale que fica colorido ao passar o mouse */}
        <div className="flex w-fit items-center animate-marquee hover:[animation-play-state:paused] opacity-70 grayscale hover:grayscale-0 transition-all duration-500 py-2">
          {duplicatedPartners.map((partner, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center mx-8 sm:mx-12 transition-transform cursor-pointer hover:scale-110"
            >
              {partner.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={partner.logo}
                  alt={`Logo ${partner.name}`}
                  // A altura fixa garante que todas fiquem com tamanhos iguais e proporcionais
                  className="h-10 md:h-12 w-auto object-contain max-w-[180px]"
                />
              ) : (
                <span className="h-10 md:h-12 flex items-center text-xl md:text-2xl font-heading font-semibold text-slate-700 whitespace-nowrap">
                  {partner.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Estilos injetados para a animação do carrossel (Keyframes) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); } 
        }
        .animate-marquee {
          /* Ajuste os 30s abaixo para deixar mais rápido ou mais devagar */
          animation: marquee 30s linear infinite;
        }
      `}} />
    </section>
  );
};