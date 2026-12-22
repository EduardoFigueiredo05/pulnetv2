import React from 'react';

export const ServiceBackupContent = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: Texto */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              A segurança das informações não é opção, é necessidade.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              O Backup em Nuvem surge como uma solução eficaz e acessível, permitindo que empresas de todos os portes protejam seus dados de forma segura, escalável e automatizada, sem a necessidade de investimentos pesados em infraestrutura física.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              A solução Pulnet Cloud Backup oferece uma combinação poderosa de segurança, flexibilidade e baixo custo, sendo uma escolha ideal para empresas que desejam proteger seus dados e garantir a continuidade dos negócios em situações de crise ou ataques virtuais.
            </p>

            {/* Caixa de Destaque */}
            <div className="bg-slate-50 border-l-4 border-[#00D4FF] p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                Conformidade Total
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Nossa solução auxilia ativamente sua empresa a atender às exigências e regulamentações do mercado, como LGPD, HIPAA e PCI-DSS, garantindo auditorias sem dores de cabeça.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Card Escuro com Benefícios */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              Principais Benefícios:
            </h3>
            
            <ul className="space-y-5 relative z-10">
              {[
                { title: 'Redução de Custos', desc: 'Elimina investimentos em servidores físicos de backup.' },
                { title: 'Escalabilidade', desc: 'Ajuste o espaço de armazenamento conforme o crescimento.' },
                { title: 'Acesso Remoto', desc: 'Recupere seus dados de qualquer lugar, a qualquer momento.' },
                { title: 'Automação', desc: 'Agendamento autônomo, garantindo dados sempre atualizados.' },
                { title: 'Recuperação de Desastres', desc: 'Restaure dados rapidamente em caso de falhas ou ataques.' },
                { title: 'Alta Disponibilidade', desc: 'Redundância geográfica mantendo seus arquivos sempre acessíveis.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm md:text-base">{item.title}</h4>
                    <p className="text-slate-400 text-xs md:text-sm mt-0.5">{item.desc}</p>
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