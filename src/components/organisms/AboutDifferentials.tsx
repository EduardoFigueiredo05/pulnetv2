import React from 'react';
import Link from 'next/link';
import { Icon, type IconName } from '@/components/atoms/Icons';

// Seção "Nossos Diferenciais" da página Sobre (destino do botão do hero).
const items: { icon: IconName; title: string; desc: string; href: string; linkText: string }[] = [
  {
    icon: 'link',
    title: 'Parcerias oficiais',
    desc: 'Parceiros Microsoft CSP, Google Workspace, Fortinet, Acronis, Bitdefender, Kaspersky, TP-Link e Intelbras: licenças originais e acesso direto ao suporte dos fabricantes.',
    href: '/parceiros/',
    linkText: 'Conheça os parceiros',
  },
  {
    icon: 'chart',
    title: 'Monitoramento próprio',
    desc: 'Servidores, firewalls, links e backups acompanhados de forma contínua, com alertas automáticos 24/7 e atuação da equipe em horário comercial.',
    href: '/servicos/monitoramento-infraestrutura/',
    linkText: 'Ver monitoramento',
  },
  {
    icon: 'wrench',
    title: 'Laboratório de manutenção',
    desc: 'Laboratório próprio para diagnóstico e reparo de computadores e notebooks, com rastreabilidade de cada equipamento por ordem de serviço.',
    href: '/servicos/laboratorio-manutencao/',
    linkText: 'Ver laboratório',
  },
  {
    icon: 'clipboard',
    title: 'Metodologia definida',
    desc: 'Diagnóstico, arquitetura da solução, implantação e gestão contínua, com chamados registrados, processos documentados e relatórios periódicos.',
    href: '/servicos/processos-governanca-ti/',
    linkText: 'Ver processos',
  },
];

export const AboutDifferentials = () => {
  return (
    <section id="nossos-diferenciais" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-[#00D4FF]/10 text-sky-700 text-xs font-bold tracking-widest uppercase mb-4">
            Nossos Diferenciais
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            O que a sua empresa encontra na Pulnet
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.title} className="bg-slate-50 rounded-2xl p-7 border border-slate-200 hover:border-brand-accent hover:shadow-lg transition-all duration-300 group flex flex-col">
              <div className="w-12 h-12 bg-brand-accent rounded-xl flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                <Icon name={item.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{item.desc}</p>
              <Link href={item.href} className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:underline">
                {item.linkText} <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
