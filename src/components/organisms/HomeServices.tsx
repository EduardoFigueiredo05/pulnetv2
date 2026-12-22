import React from "react";
import Link from "next/link";
import { categories, solutionHref } from "@/data/solutions";
import { Icon } from "@/components/atoms/Icons";

// Pilares da home: um cartão por categoria da estrutura de soluções (v5).
export const HomeServices = () => {
  return (
    <section id="servicos" className="py-24 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
            Nossos Pilares
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight">
            Soluções Corporativas Escaláveis
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-6">
            Sete frentes que cobrem a TI da sua empresa de ponta a ponta. Contrate uma solução avulsa ou reúna tudo em um único contrato.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => {
            const first = cat.pages.find((p) => !p.shortcut) ?? cat.pages[0];
            const highlight = index === 0;
            return (
              <div
                key={cat.id}
                className={`rounded-3xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  highlight
                    ? "bg-[#020B1A] text-white lg:col-span-2 border border-cyan-950"
                    : "bg-white border border-slate-200 hover:border-brand-accent"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                    highlight ? "bg-[#00D4FF]/10 text-[#00D4FF]" : "bg-brand-accent text-white"
                  }`}
                >
                  <Icon name={cat.icon} className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-heading font-semibold mb-3 ${highlight ? "text-white" : "text-slate-900"}`}>
                  {cat.shortTitle}
                </h3>
                <p className={`text-sm leading-relaxed mb-6 ${highlight ? "text-slate-400" : "text-slate-600"}`}>
                  {cat.description}
                </p>

                <ul className={`space-y-2 mb-8 ${highlight ? "sm:columns-2 sm:gap-8" : ""}`}>
                  {cat.pages.map((p) => (
                    <li key={p.slug} className="break-inside-avoid">
                      <Link
                        href={solutionHref(p)}
                        className={`text-[13px] font-medium hover:underline ${highlight ? "text-slate-300 hover:text-[#00D4FF]" : "text-slate-700 hover:text-sky-700"}`}
                      >
                        {p.menuTitle ?? p.title}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={solutionHref(first)}
                  className={`mt-auto inline-flex items-center gap-2 text-sm font-bold ${highlight ? "text-[#00D4FF]" : "text-sky-700"}`}
                >
                  Ver soluções <Icon name="arrowRight" className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
