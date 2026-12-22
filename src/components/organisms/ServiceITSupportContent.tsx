import React from 'react';

export const ServiceITSupportContent = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: Texto e Destaque */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Eficiência no suporte é fundamental para o sucesso do usuário.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              O IT Support da Pulnet Tecnologia atua como o ponto de contato principal para a resolução de problemas técnicos, garantindo que incidentes sejam gerenciados de maneira organizada e eficiente.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Com uma equipe dedicada, não apenas solucionamos problemas, mas também antecipamos necessidades e geramos relatórios estratégicos que auxiliam na melhoria contínua da infraestrutura tecnológica da sua empresa.
            </p>

            {/* Caixa de Destaque (Igual ao estilo Cloud) */}
            <div className="bg-slate-50 border-l-4 border-[#00D4FF] p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Suporte Proativo e Remoto
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Resolvemos problemas à distância com agilidade, ideal para equipes distribuídas. Identificamos padrões de falhas e agimos antes que se tornem problemas maiores.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Card Escuro (Igual ao estilo Cloud) */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              Vantagens do Gerenciamento:
            </h3>
            
            <ul className="space-y-6 relative z-10">
              {[
                { title: 'Resolução Rápida', desc: 'Minimização do tempo de inatividade operacional.' },
                { title: 'Centralização de Chamados', desc: 'Acompanhamento e priorização organizada.' },
                { title: 'Eficiência Operacional', desc: 'Automação de processos internos de TI.' },
                { title: 'Base de Conhecimento', desc: 'Documentação de soluções para agilidade futura.' },
                { title: 'Conformidade e Segurança', desc: 'Alinhamento com as boas práticas do setor.' },
                { title: 'Relatórios e Métricas', desc: 'Insights claros sobre o desempenho do suporte.' }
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