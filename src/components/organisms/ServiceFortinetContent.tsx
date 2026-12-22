import React from 'react';

export const ServiceFortinetContent = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: Texto Principal */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Uma defesa robusta e em camadas contra o cibercrime.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              A Fortinet oferece uma ampla gama de produtos e serviços para proteger sua infraestrutura de TI, garantindo a segurança e integridade dos seus dados em um ambiente digital cada vez mais complexo.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Através da Pulnet Tecnologia, sua empresa acessa consultoria especializada para identificar vulnerabilidades e fortalecer defesas contra ameaças em constante evolução.
            </p>

            {/* Caixa de Destaque */}
            <div className="bg-slate-50 border-l-4 border-red-600 p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                Suporte Técnico 24/7 Dedicado
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Garantimos o funcionamento contínuo dos seus sistemas com uma equipe disponível 24 horas por dia, 7 dias por semana, para resolver qualquer incidente crítico de segurança.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Card Escuro com Serviços */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden border border-red-900/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              Nossos Serviços Fortinet:
            </h3>
            
            <ul className="space-y-6 relative z-10">
              {[
                { title: 'Implementação e Integração', desc: 'Configuração otimizada e eficiente desde o dia zero.' },
                { title: 'Consultoria em Segurança', desc: 'Identificação de vulnerabilidades e proposta de defesas.' },
                { title: 'Monitoramento Proativo', desc: 'Detecção e resposta rápida a ameaças emergentes.' },
                { title: 'Renovação de Licenciamento', desc: 'Gestão de contratos para manter sua proteção atualizada.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600/10 flex items-center justify-center text-red-500 mt-1">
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