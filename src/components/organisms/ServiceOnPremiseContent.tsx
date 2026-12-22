import React from 'react';

export const ServiceOnPremiseContent = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: Texto Principal */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Desempenho sob medida para a sua operação.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Oferecemos uma abordagem completa que inclui venda consultiva e serviços especializados de implantação, garantindo poder, flexibilidade e um desempenho escalável e confiável, adaptados às suas necessidades específicas.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Conte conosco para transformar sua infraestrutura de TI com soluções de servidores on-premise, apoiadas por serviços contínuos que mantêm o coração da sua empresa sempre batendo.
            </p>

            {/* Caixa de Destaque */}
            <div className="bg-slate-50 border-l-4 border-[#00D4FF] p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Implantação Especializada
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Nossa equipe técnica não apenas fornece o hardware, mas realiza toda a configuração otimizada e eficiente desde o dia zero, garantindo a transição perfeita.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Card Escuro com Lista */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              Principais Vantagens:
            </h3>
            
            <ul className="space-y-6 relative z-10">
              {[
                { title: 'Desempenho Robusto', desc: 'Processamento eficiente de cargas de trabalho intensivas.' },
                { title: 'Segurança Avançada', desc: 'Controle total sobre os dados e compliance rigoroso.' },
                { title: 'Customização Flexível', desc: 'Configurações personalizadas que atendem à sua demanda.' },
                { title: 'Alta Confiabilidade', desc: 'Disponibilidade contínua de serviços críticos.' },
                { title: 'Venda Consultiva', desc: 'Ajudamos a escolher o servidor ideal para o seu momento.' },
                { title: 'Suporte e Manutenção', desc: 'Garantia de funcionamento contínuo e máxima performance.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};