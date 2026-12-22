import React from 'react';
import Image from 'next/image';

export const ServicesIntro = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Mosaico de Imagens (Bento Grid) */}
          <div className="grid grid-cols-2 gap-4 h-[500px]">
            <div className="rounded-3xl h-full overflow-hidden relative shadow-lg">
              <Image src="/images/servidores.jpg" alt="Rack de servidores em data center" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <div className="rounded-3xl h-full overflow-hidden relative shadow-lg transform translate-y-8">
              <Image src="/images/cabos-de-rede.jpg" alt="Cabeamento de rede organizado" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
          </div>

          {/* Conteúdo em Texto */}
          <div>
            <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
              Eleve sua operação
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Infraestrutura Robusta para o Cenário Digital.
            </h2>
            <p className="text-slate-600 mb-10 text-lg leading-relaxed">
              Atuamos como uma extensão tecnológica do seu negócio, garantindo que sua equipe tenha as melhores ferramentas, segurança em camadas e alta disponibilidade para focar no que realmente importa.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-[#00D4FF]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Planejamento Estratégico</h4>
                  <p className="text-slate-600 text-sm">Análise completa do seu ambiente para desenhar a arquitetura de TI ideal para o seu momento de mercado.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-[#00D4FF]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Execução de Projetos</h4>
                  <p className="text-slate-600 text-sm">Implantação planejada e segura, com SLAs definidos e o menor impacto possível na operação.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};