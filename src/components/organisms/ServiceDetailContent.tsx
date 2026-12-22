import React from 'react';

export const ServiceDetailContent = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: O Texto Institucional */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              A verdadeira transformação digital começa na base.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Como Parceira <strong>Tundra Cloud</strong>, disponibilizamos ambientes de Cloud Computing baseados na tecnologia líder <strong>VMware</strong>, permitindo a hospedagem de servidores, aplicações e serviços corporativos em uma estrutura altamente disponível e protegida.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              A computação em nuvem da Pulnet reduz custos com infraestrutura física, aumenta a flexibilidade operacional e garante que sua empresa esteja preparada para escalar rapidamente, sem os gargalos das limitações tecnológicas tradicionais.
            </p>

            {/* Caixa de Destaque Financeiro (Argumento de Venda Forte do seu texto) */}
            <div className="bg-slate-50 border-l-4 border-[#00D4FF] p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Previsibilidade de Investimentos
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Sem surpresas no fim do mês. Nossa solução não possui cobrança adicional por tráfego de dados e é 100% precificada em Real (BRL), já com todos os impostos inclusos.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Os recursos "As soluções incluem" do seu texto */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              O que está incluso na arquitetura:
            </h3>
            
            <ul className="space-y-6 relative z-10">
              {[
                { title: 'Virtualização de Servidores', desc: 'Ambientes isolados e otimizados.' },
                { title: 'Disaster Recovery', desc: 'Plano de continuidade de negócios ativo.' },
                { title: 'Backup Integrado', desc: 'Rotinas de cópia de segurança automatizadas.' },
                { title: 'Expansão Sob Demanda', desc: 'Aumente recursos com apenas um clique.' },
                { title: 'Conectividade Segura', desc: 'Túneis criptografados de ponta a ponta.' },
                { title: 'Gerenciamento Especializado', desc: 'Monitoramento 24/7 pela equipe Pulnet.' }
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