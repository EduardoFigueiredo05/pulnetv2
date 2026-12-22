import React from 'react';

export const ServiceBitdefenderContent = () => {
  const benefits = [
    { title: "Proteção Avançada", desc: "Detecção proativa de malware, ransomware e phishing com machine learning." },
    { title: "Gerenciamento Centralizado", desc: "Console unificado para dispositivos físicos, virtuais e na nuvem." },
    { title: "Desempenho Otimizado", desc: "Proteção eficiente sem comprometer a performance dos dispositivos." },
    { title: "Segurança Multicamadas", desc: "Abordagem robusta com firewall, anti-exploit e sandboxing." },
    { title: "EDR Integrado", desc: "Monitoramento contínuo e respostas rápidas a ameaças avançadas." },
    { title: "Suporte Cloud e Virtual", desc: "Proteção completa para VMware, Citrix, Azure, AWS e outros." },
    { title: "Conformidade Global", desc: "Facilita o cumprimento de regulamentos como GDPR, HIPAA e PCI-DSS." },
    { title: "Atualizações Automáticas", desc: "Mantém os endpoints sempre protegidos com as últimas definições." },
    { title: "Relatórios Detalhados", desc: "Visibilidade em tempo real para decisões estratégicas informadas." },
    { title: "Prevenção Interna", desc: "Controle de dispositivos e monitoramento de comportamento suspeito." }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: Texto Principal */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Inteligência Artificial aplicada à segurança de ponta a ponta.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              A <strong>Bitdefender Business Security</strong> oferece uma solução avançada desenhada para empresas de todos os portes. Garantimos a proteção completa em ambientes híbridos e distribuídos, com uma gestão simplificada e extremamente eficiente.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Nossa abordagem utiliza análise comportamental de ponta para neutralizar ataques antes mesmo que eles sejam executados, preservando a integridade das suas informações críticas.
            </p>

            {/* Caixa de Destaque */}
            <div className="bg-slate-50 border-l-4 border-[#00D4FF] p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                Detecção e Resposta a Incidentes (EDR)
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Vá além do antivírus tradicional. O EDR monitora continuamente a sua rede, proporcionando respostas ultra-rápidas a ameaças avançadas e desconhecidas (Zero-Day).
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Card Escuro com os 10 Benefícios */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              Principais Benefícios:
            </h3>
            
            {/* Lista com gap ajustado para caber os 10 itens de forma elegante */}
            <ul className="space-y-4 relative z-10">
              {benefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{item.title}</h4>
                    <p className="text-slate-400 text-[13px] leading-snug">{item.desc}</p>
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