import React from 'react';

export const AboutHistory = () => {
  return (
    <section id="nossa-historia" className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Coluna da Imagem (Vertical) */}
          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1 bg-slate-900 flex items-center justify-center border border-slate-100">
            {/* Imagem Placeholder - Substituir pela foto da sala de controle */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020B1A] to-transparent opacity-80 z-10"></div>
            <span className="text-slate-500 text-sm relative z-20">
                [ Inserir Imagem da Sala de Controle (Vertical) ]
            </span>
          </div>

          {/* Coluna de Conteúdo */}
          <div className="order-1 lg:order-2">
            <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-widest uppercase mb-6">
              Nossa Trajetória
            </span>
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              Evolução contínua em São Paulo desde 2017.
            </h2>
            
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed mb-10">
              <p>
                A Pulnet Tecnologia nasceu da visão de que empresas em São Paulo precisavam de mais do que apenas suporte técnico básico; precisavam de um parceiro estratégico que entendesse a urgência e a complexidade do ambiente de negócios moderno.
              </p>
              <p>
                Fundada em dezembro de 2017, a Pulnet reúne a experiência de uma liderança que empreende em tecnologia há 24 anos. Desde então, ampliamos o portfólio de gestão de TI e redes para segurança da informação, backup, nuvem, colaboração e licenciamento, mantendo a proximidade de uma equipe enxuta e processos de nível corporativo.
              </p>
            </div>

            {/* Cards de Estatísticas idênticos à referência */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="bg-[#020B1A] rounded-2xl p-8 transform hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-slate-200">
                <div className="text-4xl font-black text-[#00D4FF] mb-2">24</div>
                <div className="text-slate-300 font-medium text-sm tracking-wide">
                  Anos de experiência da liderança em tecnologia
                </div>
              </div>

              <div className="bg-[#020B1A] rounded-2xl p-8 transform hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-slate-200">
                <div className="text-4xl font-black text-[#00D4FF] mb-2">120+</div>
                <div className="text-slate-300 font-medium text-sm tracking-wide">
                  Projetos Entregues
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};