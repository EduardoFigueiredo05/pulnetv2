"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { categories, solutionHref, type SolutionCategory } from '@/data/solutions';
import { site } from '@/data/site';
import { Icon } from '@/components/atoms/Icons';

// Distribuição das 7 categorias nas 4 colunas do mega menu (equilibra a altura das colunas).
const menuColumns: string[][] = [
  ['gestao-de-ti'],
  ['seguranca-da-informacao', 'backup-e-continuidade', 'computacao-em-nuvem'],
  ['colaboracao-e-produtividade', 'infraestrutura-e-redes'],
  ['licenciamento-de-software'],
];

const byId = (id: string) => categories.find((c) => c.id === id) as SolutionCategory;

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Na home, enquanto a página está no topo, o cabeçalho fica em vidro sobre a imagem do hero.
  const glass = pathname === '/' && !isScrolled && !mobileOpen;

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  const getNavClasses = (path: string) => {
    const active = isActive(path);
    if (glass) {
      return `relative text-[15px] pb-1 transition-colors flex items-center gap-1 ${
        active ? 'font-semibold text-white' : 'font-medium text-slate-200 hover:text-white'
      }`;
    }
    return `relative text-[15px] pb-1 transition-colors flex items-center gap-1 ${
      active
        ? 'font-semibold text-sky-700 after:block after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-sky-700'
        : 'font-medium text-slate-600 hover:text-sky-700 after:block after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-sky-700 after:transition-all after:duration-300 hover:after:w-full'
    }`;
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        glass ? 'bg-transparent pt-5' : `bg-[#F8FAFC] ${isScrolled ? 'shadow-md py-3' : 'py-4'}`
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between relative transition-all duration-300 ${
          glass
            ? 'px-4 sm:px-6 py-2.5 mx-4 xl:mx-auto rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'px-4 sm:px-6 lg:px-8'
        }`}
      >

        {/* Logo Pulnet */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="Logo Pulnet Tecnologia"
            width={40}
            height={40}
            className="object-contain group-hover:scale-105 transition-transform duration-300"
            priority
          />
          <span className={`text-[22px] font-heading font-semibold tracking-tight transition-colors ${glass ? 'text-white' : 'text-slate-900'}`}>
            Pulnet Tecnologia
          </span>
        </Link>

        {/* Grupo da Direita: Navegação + Botões CTA */}
        <div className="hidden lg:flex items-center gap-8">

          <nav className="flex items-center gap-8">

            {/* ITEM 1: MEGA MENU (Soluções)
                O painel é posicionado em relação ao container do cabeçalho (e não ao botão),
                para ocupar a largura do site sem sair da tela. O py/-my do grupo cria uma
                "ponte" invisível entre o botão e o painel, para o hover não se perder. */}
            <div className="group py-4 -my-4">
              <button className={getNavClasses('/servicos')} aria-haspopup="true">
                Soluções
                <svg className="w-4 h-4 ml-0.5 group-hover:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>

              {/* Corpo do Mega Menu */}
              <div className="absolute top-full left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-8 relative z-10 max-h-[calc(100vh-110px)] overflow-y-auto">
                  <div className="grid grid-cols-4 gap-8">
                    {menuColumns.map((col, ci) => (
                      <div key={ci} className="flex flex-col gap-7">
                        {col.map((id) => {
                          const cat = byId(id);
                          return (
                            <div key={id}>
                              <h4 className="text-[#00D4FF] font-heading font-semibold text-[13px] mb-3 uppercase tracking-wide">{cat.shortTitle}</h4>
                              <ul className="space-y-3">
                                {cat.pages.map((p) => (
                                  <li key={p.slug}>
                                    <Link href={solutionHref(p)} className="block group/link">
                                      <strong className="text-slate-900 font-bold block text-[14px] leading-snug group-hover/link:text-sky-600 transition-colors">{p.menuTitle ?? p.title}</strong>
                                      <span className="text-slate-500 text-[12px] block mt-0.5 leading-snug">{p.tagline}</span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                        {ci === menuColumns.length - 1 && (
                          <Link
                            href="/servicos/"
                            className="mt-auto inline-flex items-center gap-2 text-[14px] font-bold text-sky-700 hover:underline"
                          >
                            Ver todas as soluções <Icon name="arrowRight" className="w-4 h-4" />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ITEM 2: Link Solto (Sobre) */}
            <Link href="/sobre/" className={getNavClasses('/sobre')}>
              Sobre a Pulnet
            </Link>
          </nav>

          {/* Divisor Visual */}
          <div className={`w-px h-6 ${glass ? 'bg-white/20' : 'bg-slate-200'}`}></div>

          {/* Botões de Ação (CTAs) */}
          <div className="flex items-center gap-3">
            <Link
              href="/contato/"
              className={`inline-flex items-center justify-center px-5 py-2 text-[14px] font-bold rounded-md transition-all shadow-sm ${
                glass ? 'text-[#020B1A] bg-white hover:bg-slate-100 border border-white' : 'text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400'
              }`}
            >
              Fale conosco
            </Link>

            {/* ITEM 3: ÁREA DO CLIENTE */}
            <div className="group relative">
              <button className={`inline-flex items-center justify-center gap-2 px-5 py-2 text-[14px] font-bold rounded-md transition-all shadow-sm ${
                glass ? 'text-white bg-white/10 hover:bg-white/20 border border-white/20' : 'text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200'
              }`}>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                  <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                </svg>
                Área do Cliente
              </button>

              {/* Dropdown Card Flutuante */}
              <div className="absolute top-full right-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 z-50">

                {/* Detalhe da setinha apontando para cima */}
                <div className="absolute top-2 right-12 w-4 h-4 bg-white transform rotate-45 border-t border-l border-slate-100"></div>

                <div className="w-80 bg-white rounded-xl shadow-2xl border border-slate-100 p-5 flex flex-col gap-2 relative z-10">

                  {/* Bloco 1: Horário */}
                  <div className="flex items-center gap-3 bg-sky-50 p-3 rounded-lg border border-sky-100/50">
                    <Icon name="clock" className="w-5 h-5 text-sky-500 flex-shrink-0" />
                    <span className="text-[13px] font-medium text-slate-700">{site.businessHoursCapitalized}</span>
                  </div>

                  {/* Bloco 2: Telefone */}
                  <a href={site.phone.href} className="flex items-center gap-3 bg-sky-50 p-3 rounded-lg border border-sky-100/50 hover:bg-sky-100/60 transition-colors">
                    <Icon name="phone" className="w-5 h-5 text-sky-500 flex-shrink-0" />
                    <span className="text-[13px] font-medium text-slate-700">{site.phone.display}</span>
                  </a>

                  {/* Bloco 3: E-mail */}
                  <a href={`mailto:${site.emails.support}`} className="flex items-center gap-3 bg-sky-50 p-3 rounded-lg border border-sky-100/50 mb-2 hover:bg-sky-100/60 transition-colors">
                    <Icon name="mail" className="w-5 h-5 text-sky-500 flex-shrink-0" />
                    <span className="text-[13px] font-medium text-slate-700">{site.emails.support}</span>
                  </a>

                  {/* Botão WhatsApp */}
                  <Link href={site.whatsappSupport.href} target="_blank" rel="noopener noreferrer" className="w-full bg-[#2dd45b] hover:bg-[#28c253] text-white text-[13px] font-bold tracking-wider uppercase py-3 rounded-lg text-center transition-colors shadow-sm">
                    Suporte WhatsApp {site.whatsappSupport.display}
                  </Link>

                  {/* Botão Portal do Cliente */}
                  <Link href={site.customerPortal} target="_blank" rel="noopener noreferrer" className="w-full bg-[#020B1A] hover:bg-slate-800 text-white text-[13px] font-bold tracking-wider uppercase py-3 rounded-lg text-center transition-colors shadow-sm">
                    Portal do Cliente
                  </Link>

                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Botão do Menu Mobile */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className={`p-2 rounded-lg transition-colors ${glass ? 'text-white hover:bg-white/10' : 'text-slate-900 hover:bg-slate-200'}`}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

      </div>

      {/* Painel do Menu Mobile */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-200 shadow-xl max-h-[calc(100vh-72px)] overflow-y-auto">
          <nav
            className="px-4 py-4 flex flex-col"
            // Fecha o menu mobile ao clicar em qualquer link
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) setMobileOpen(false);
            }}
          >
            <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">Soluções</p>
            {categories.map((cat) => {
              const open = mobileCategory === cat.id;
              return (
                <div key={cat.id} className="border-b border-slate-100">
                  <button
                    onClick={() => setMobileCategory(open ? null : cat.id)}
                    className="w-full flex items-center justify-between px-2 py-3 text-left text-[15px] font-semibold text-slate-900"
                    aria-expanded={open}
                  >
                    {cat.shortTitle}
                    <svg className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {open && (
                    <ul className="pb-3 pl-4 space-y-2">
                      {cat.pages.map((p) => (
                        <li key={p.slug}>
                          <Link href={solutionHref(p)} className="block py-1 text-[14px] text-slate-600 hover:text-sky-700">
                            {p.menuTitle ?? p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            <Link href="/servicos/" className="px-2 py-3 text-[15px] font-semibold text-sky-700 border-b border-slate-100">Ver todas as soluções</Link>
            <Link href="/sobre/" className="px-2 py-3 text-[15px] font-semibold text-slate-900 border-b border-slate-100">Sobre a Pulnet</Link>
            <Link href="/contato/" className="px-2 py-3 text-[15px] font-semibold text-slate-900 border-b border-slate-100">Fale conosco</Link>

            <div className="mt-4 bg-slate-50 rounded-xl p-4 flex flex-col gap-2">
              <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400">Área do Cliente</p>
              <p className="text-[13px] text-slate-600">{site.businessHoursCapitalized}</p>
              <Link href={site.whatsappSupport.href} target="_blank" rel="noopener noreferrer" className="w-full bg-[#2dd45b] text-white text-[13px] font-bold uppercase py-3 rounded-lg text-center">
                Suporte WhatsApp
              </Link>
              <Link href={site.customerPortal} target="_blank" rel="noopener noreferrer" className="w-full bg-[#020B1A] text-white text-[13px] font-bold uppercase py-3 rounded-lg text-center">
                Portal do Cliente
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
