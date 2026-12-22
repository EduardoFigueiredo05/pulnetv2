import React from 'react';

export const HomePain = () => {
  const points = [
    "Computadores lentos travando a equipe",
    "Medo constante de perda de dados",
    "Arquivos espalhados sem segurança",
    "Capital imobilizado em firewall, switches e Wi-Fi"
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Coluna da Esquerda: Texto */}
          <div className="pr-0 lg:pr-8">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight leading-tight mb-6">
              Sua TI é um motor de crescimento ou uma fonte constante de interrupções?
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Paradas inesperadas, vulnerabilidades digitais e gargalos operacionais custam milhares de reais todos os meses para empresas em crescimento.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              A Pulnet Tecnologia elimina essas fricções. Nós assumimos a engenharia e o gerenciamento completo da sua infraestrutura para que sua liderança foque no que realmente importa: <strong className="text-slate-900">escala e faturamento.</strong>
            </p>
          </div>

          {/* Coluna da Direita: Card Maior e Destacado */}
          <div className="bg-[#020B1A] rounded-[2rem] p-10 md:p-14 shadow-2xl relative transform lg:scale-105 z-10">
            {/* Efeitos de luz no fundo do card */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00D4FF]/5 rounded-full blur-3xl pointer-events-none"></div>

            <h3 className="text-2xl md:text-3xl font-heading font-semibold text-white mb-8 relative z-10 flex items-center gap-3">
              <svg className="w-8 h-8 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              Gargalos que eliminamos:
            </h3>

            {/* Lista com visual de "Cards" internos */}
            <div className="space-y-4 relative z-10">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 rounded-xl hover:bg-white/10 transition-colors duration-300">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center flex-shrink-0 shadow-inner">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </div>
                  <span className="text-white text-lg font-normal">{point}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
