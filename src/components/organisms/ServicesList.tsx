import React from 'react';
import Link from 'next/link';
import { categories, solutionHref } from '@/data/solutions';
import { Icon } from '@/components/atoms/Icons';

// Lista completa de soluções, agrupada nas 7 categorias da estrutura v5.
export const ServicesList = () => {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
            Nossas Ofertas
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 leading-tight">
            Todas as soluções da Pulnet, organizadas por área.
          </h2>
        </div>

        <div className="space-y-16">
          {categories.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 border-b border-slate-200 pb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-accent rounded-xl flex items-center justify-center text-white flex-shrink-0">
                    <Icon name={cat.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-heading font-semibold text-slate-900">{cat.title}</h3>
                    <p className="text-slate-600 mt-1 max-w-3xl">{cat.description}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.pages.map((p) => p.shortcut ? (
                  <div key={p.slug} className="bg-white p-7 rounded-3xl border border-dashed border-slate-300 flex flex-col">
                    <h4 className="text-lg font-heading font-semibold text-slate-900 mb-3">{p.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{p.summary}</p>
                    <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                      <Link href="/servicos/microsoft-365/" className="text-sm font-bold text-sky-700 hover:underline">Microsoft 365 &rarr;</Link>
                      <Link href="/servicos/google-workspace/" className="text-sm font-bold text-sky-700 hover:underline">Google Workspace &rarr;</Link>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={p.slug}
                    href={solutionHref(p)}
                    className="group bg-white p-7 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-brand-accent transition-all duration-300 flex flex-col"
                  >
                    <h4 className="text-lg font-heading font-semibold text-slate-900 mb-3">{p.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{p.summary}</p>
                    <span className="mt-auto text-sm font-bold text-sky-700 flex items-center gap-2">
                      Saiba mais
                      <Icon name="arrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
