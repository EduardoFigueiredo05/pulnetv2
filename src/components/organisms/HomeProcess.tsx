import React from 'react';

export const HomeProcess = () => {
  return (
    <section className="py-24 bg-white border-b border-slate-100 overflow-hidden">
      {/* Estilo embutido para garantir a animação sem mexer no Tailwind Config */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes flowLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-flow-line {
          animation: flowLine 3s linear infinite;
        }
      `}} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight">
            Nossa Metodologia em 3 Passos
          </h2>
          <p className="text-lg text-slate-600 mt-4">Como transformamos sua TI de forma indolor e planejada.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">

          {/* Linha conectora com a animação (visível apenas no desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1.5 bg-slate-100 rounded-full overflow-hidden z-0">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent animate-flow-line"></div>
          </div>

          {/* Passo 1 */}
          <div className="relative text-center z-10">
            <div className="w-24 h-24 mx-auto bg-slate-50 border-4 border-white shadow-xl rounded-full flex items-center justify-center text-3xl font-heading font-semibold text-[#00D4FF] mb-6">
              1
            </div>
            <h3 className="text-xl font-heading font-semibold text-slate-900 mb-3">Diagnóstico Preciso</h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Mapeamos todos os seus ativos, servidores e gargalos de segurança para entender exatamente onde sua empresa está perdendo dinheiro.
            </p>
          </div>

          {/* Passo 2 */}
          <div className="relative text-center z-10">
            <div className="w-24 h-24 mx-auto bg-[#020B1A] border-4 border-white shadow-xl rounded-full flex items-center justify-center text-3xl font-heading font-semibold text-white mb-6">
              2
            </div>
            <h3 className="text-xl font-heading font-semibold text-slate-900 mb-3">Arquitetura da Solução</h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Desenhamos um projeto sob medida, escolhendo as tecnologias certas (como Fortinet e M365) para criar um ambiente escalável.
            </p>
          </div>

          {/* Passo 3 */}
          <div className="relative text-center z-10">
            <div className="w-24 h-24 mx-auto bg-[#00D4FF] border-4 border-white shadow-xl rounded-full flex items-center justify-center text-3xl font-heading font-semibold text-[#020B1A] mb-6">
              3
            </div>
            <h3 className="text-xl font-heading font-semibold text-slate-900 mb-3">Implantação e Gestão</h3>
            <p className="text-slate-600 leading-relaxed text-sm md:text-base">
              Nossa equipe implanta tudo com o menor impacto possível na operação e assume a gestão do ambiente, com monitoramento 24/7 e alertas automáticos.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
