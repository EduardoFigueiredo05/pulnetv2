import React from 'react';

export const MicrosoftServices = () => {
  const m365Services = [
    {
      title: "Gerenciamento do Tenant",
      description: "Administração completa do seu portal Microsoft. Cuidamos do licenciamento, políticas globais e monitoramento de saúde do ambiente.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
    },
    {
      title: "Implantação do Ambiente",
      description: "Planejamento estruturado e migração segura de e-mails, arquivos e sistemas para a nuvem da Microsoft com zero impacto na sua operação.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
    },
    {
      title: "Gestão de Acessos",
      description: "Controle rigoroso de identidades (IAM). Garantimos que cada colaborador acesse apenas as informações pertinentes ao seu cargo.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"></path></svg>
    },
    {
      title: "Estrutura de Pastas (SharePoint)",
      description: "Desenhamos uma arquitetura de informação inteligente e lógica, padronizando a guarda de documentos para facilitar a busca e auditoria.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg>
    },
    {
      title: "Desenvolvimento de Intranet",
      description: "Criação de portais corporativos modernos e engajadores para centralizar comunicados, políticas internas e ferramentas do RH.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
    },
    {
      title: "Suporte Especializado M365",
      description: "Atendimento técnico ágil para troubleshooting do pacote Office, Teams, Exchange e resolução de dúvidas dos seus usuários.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
    },
    {
      title: "Segurança de Dados e Conformidade",
      description: "Configuração de DLP (Prevenção contra Perda de Dados) e políticas de retenção para blindar suas informações e garantir alinhamento à LGPD.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
    },
    {
      title: "Automação de Processos",
      description: "Substituímos planilhas e tarefas manuais por fluxos de trabalho inteligentes utilizando as ferramentas do Power Automate.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="mb-16">
          <span className="text-[#00D4FF] font-semibold tracking-wide uppercase text-sm">
            Ecossistema Cloud
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6">
            Especialistas em Microsoft 365
          </h2>
          <p className="text-slate-400 max-w-2xl text-lg">
            Extraia o máximo do seu investimento. Muito além do pacote Office, transformamos a suíte da Microsoft no verdadeiro motor de produtividade e segurança da sua empresa.
          </p>
        </div>

        {/* Grid de Serviços */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {m365Services.map((service, index) => (
            <div 
              key={index}
              className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:bg-slate-800 hover:border-[#00D4FF]/50 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center text-[#00D4FF] mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};