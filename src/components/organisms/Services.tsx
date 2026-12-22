import React from 'react';
import { ServiceCard } from '../molecules/ServiceCard';

export const Services = () => {
  const servicesData = [
    {
      title: "Suporte Helpdesk Gerenciado",
      description: "Atendimento técnico centralizado com SLA rigoroso e resolução preditiva. Suporte local e remoto focado em eliminar o tempo de inatividade da sua equipe.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
      link: "/servicos/gerenciamento-ti"
    },
    {
      title: "Servidores (On-Premise & Cloud)",
      description: "Desenho de arquitetura, venda consultiva e implantação especializada. Estruturas físicas de alta performance ou servidores em nuvem resilientes com custos previsíveis em Real (BRL).",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>,
      link: "/servicos/servidores-on-premise"
    },
    {
      title: "Ambiente Microsoft 365",
      description: "Governança completa e segurança da informação. Estruturação profissional do SharePoint, e-mails corporativos protegidos contra spam e controle avançado de acessos por cargo.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11V5a2 2 0 00-2-2H4a2 2 0 00-2 2v6a13 13 0 002.218 7.441L5 17m4.753 3.571A13.951 13.951 0 0014 11V5a2 2 0 00-2-2H9m4.753 17.571l-.053-.09A13.916 13.916 0 0013 11V5a2 2 0 002-2h3a2 2 0 002 2v6a13 13 0 00-2.218 7.441L17 17" /></svg>,
      link: "#" // Adapte para a rota do M365 quando criar
    },
    {
      title: "Hardware as a Service (HaaS)",
      description: "Locação estratégica de computadores, notebooks e infraestrutura de rede por assinatura mensal fixa. Reduza seu investimento em CAPEX e conte com suporte e troca expressa inclusos.",
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>,
      link: "/servicos/servico-hardware"
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
            Nossos Pilares Comerciais
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Soluções Corporativas Escaláveis
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            Engenharia de ponta desenhada para mitigar falhas e potencializar a performance da sua equipe.
          </p>
        </div>
        
        {/* Grid configurado em 2 colunas para dar robustez e legibilidade às copys detalhadas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard 
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              link={service.link}
            />
          ))}
        </div>

      </div>
    </section>
  );
};