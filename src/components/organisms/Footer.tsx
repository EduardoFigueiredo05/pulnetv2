'use client'; // Necessário pois usamos onClick para o botão de voltar ao topo

import React from 'react';
import Link from 'next/link';
import { categories, solutionHref } from '@/data/solutions';
import { site, copyright } from '@/data/site';
import { Icon, WhatsAppIcon } from '@/components/atoms/Icons';

const siteMap = [
  { label: 'Home', href: '/' },
  { label: 'Sobre a Pulnet', href: '/sobre/' },
  { label: 'Soluções', href: '/servicos/' },
  { label: 'Parceiros', href: '/parceiros/' },
  { label: 'Política de Privacidade', href: '/politica-de-privacidade/' },
  { label: 'Contato', href: '/contato/' },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#020B1A] text-slate-300 pt-24 pb-8 mt-20">

      {/* Efeito de Onda Animada no Topo */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-full">
        <svg
          className="relative block w-full h-[60px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
            />
          </defs>
          <g className="waves">
            <use href="#gentle-wave" x="48" y="0" fill="rgba(2, 11, 26, 0.3)" />
            <use href="#gentle-wave" x="48" y="3" fill="rgba(2, 11, 26, 0.5)" />
            <use href="#gentle-wave" x="48" y="5" fill="rgba(2, 11, 26, 0.7)" />
            <use href="#gentle-wave" x="48" y="7" fill="#020B1A" />
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Grid Principal de 4 Colunas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Coluna 1: Mapa do Site */}
          <div>
            <h3 className="text-[#00D4FF] font-heading font-semibold text-lg mb-6 tracking-wide link-animado">MAPA DO SITE</h3>
            <ul className="space-y-3">
              {siteMap.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors duration-200 text-sm link-animado">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 2: Soluções (uma entrada por categoria, apontando para a primeira página) */}
          <div>
            <h3 className="text-[#00D4FF] font-heading font-semibold text-lg mb-6 tracking-wide link-animado">SOLUÇÕES</h3>
            <ul className="space-y-3">
              {categories.map((cat) => {
                const first = cat.pages.find((p) => !p.shortcut) ?? cat.pages[0];
                return (
                  <li key={cat.id}>
                    <Link href={solutionHref(first)} className="hover:text-white transition-colors duration-200 text-sm link-animado">
                      {cat.shortTitle}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Coluna 3: Solicitar Reunião */}
          <div>
            <h3 className="text-[#00D4FF] font-heading font-semibold text-lg mb-4 tracking-wide link-animado">SOLICITAR REUNIÃO</h3>
            <p className="text-sm text-slate-400 mb-5 leading-relaxed">
              Conte o que sua empresa precisa e nossa equipe comercial retorna em até 1 dia útil para agendar uma conversa.
            </p>
            <Link
              href="/contato/"
              className="inline-flex items-center gap-2 bg-[#00D4FF] text-[#020B1A] font-bold py-3 px-6 rounded-lg hover:bg-cyan-400 transition-colors text-sm"
            >
              Solicitar reunião <Icon name="arrowRight" className="w-4 h-4" />
            </Link>
          </div>

          {/* Coluna 4: Atendimento e Suporte */}
          <div>
            <div className="mb-8">
              <h3 className="text-[#00D4FF] font-heading font-semibold text-lg mb-6 tracking-wide link-animado">ATENDIMENTO</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Icon name="phone" className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                  <a href={site.phone.href} className="hover:text-white">{site.phone.display}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="mail" className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                  <span>Comercial: <a href={`mailto:${site.emails.commercial}`} className="hover:text-white">{site.emails.commercial}</a></span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="building" className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                  <span>{site.address.full}</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[#00D4FF] font-heading font-semibold text-lg mb-4 tracking-wide">SUPORTE</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Icon name="mail" className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                  <span>Suporte: <a href={`mailto:${site.emails.support}`} className="hover:text-white">{site.emails.support}</a></span>
                </li>
                <li className="flex items-center gap-3">
                  <WhatsAppIcon className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                  <a href={site.whatsappSupport.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {site.whatsappSupport.display}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Icon name="clock" className="w-5 h-5 text-[#00D4FF] flex-shrink-0" />
                  <span>{site.businessHoursCapitalized}</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Linha Divisória */}
        <div className="border-t border-slate-800/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 relative md:pr-16">

          {/* Redes Sociais (apenas perfis ativos) */}
          <div className="flex items-center gap-3">
            <Link href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn da Pulnet Tecnologia" className="w-8 h-8 rounded-full bg-[#00D4FF] text-[#020B1A] flex items-center justify-center hover:bg-cyan-400 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </Link>
          </div>

          {/* Direitos Autorais */}
          <div className="text-sm text-center text-slate-500 max-w-xl">
            {copyright}
          </div>

          {/* Créditos */}
          <div className="text-sm text-slate-500">
            Desenvolvimento: <span className="text-slate-300">Eduardo Soares Figueiredo</span>
          </div>

          {/* Botão Flutuante: Voltar ao Topo */}
          <button
            onClick={scrollToTop}
            className="absolute -top-12 md:top-auto md:bottom-0 right-0 w-10 h-10 bg-[#00D4FF]/10 text-[#00D4FF] border border-[#00D4FF]/30 rounded flex items-center justify-center hover:bg-[#00D4FF] hover:text-[#020B1A] transition-all duration-300"
            aria-label="Voltar ao topo"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
          </button>
        </div>
      </div>

      {/* Injeção das Keyframes da Onda */}
      <style dangerouslySetInnerHTML={{__html: `
        .waves > use {
          animation: move-forever 25s cubic-bezier(.55,.5,.45,.5) infinite;
        }
        .waves > use:nth-child(1) { animation-delay: -2s; animation-duration: 7s; }
        .waves > use:nth-child(2) { animation-delay: -3s; animation-duration: 10s; }
        .waves > use:nth-child(3) { animation-delay: -4s; animation-duration: 13s; }
        .waves > use:nth-child(4) { animation-delay: -5s; animation-duration: 20s; }
        @keyframes move-forever {
          0% { transform: translate3d(-90px, 0, 0); }
          100% { transform: translate3d(85px, 0, 0); }
        }
      `}} />
    </footer>
  );
};
