import React from "react";
import Link from "next/link";
import { Header } from "@/components/organisms/Header";
import { partners } from "@/data/solutions";

export const metadata = {
  title: "Parceiros | Pulnet Tecnologia",
  description:
    "Parceiros oficiais da Pulnet: Microsoft CSP, Google Workspace, Fortinet, Acronis, Bitdefender, Kaspersky, TP-Link e Intelbras.",
  alternates: { canonical: "/parceiros/" },
};

export default function ParceirosPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-44 pb-20 lg:pt-52 lg:pb-24 bg-[#020B1A] overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-[#00D4FF]/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block py-1 px-3 rounded-full bg-[#00D4FF]/10 text-[#00D4FF] font-bold tracking-widest uppercase text-xs mb-6 border border-[#00D4FF]/20">
                Parceiros e Certificações
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-semibold text-white leading-tight mb-6 tracking-tight">
                Tecnologia dos principais fabricantes, com quem implanta e gerencia.
              </h1>
              <p className="text-lg text-slate-300 leading-relaxed">
                Somos parceiros oficiais dos fabricantes com que trabalhamos. Isso garante licenças originais, acesso ao suporte
                do fabricante e uma equipe que conhece as soluções que implanta.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((p) => (
                <div key={p.name} className="bg-slate-50 rounded-2xl p-7 border border-slate-200 hover:border-brand-accent hover:shadow-lg transition-all duration-300 flex flex-col">
                  <div className="h-14 flex items-center mb-6">
                    {p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.logo} alt={`Logo ${p.name}`} className="h-10 w-auto max-w-[160px] object-contain" />
                    ) : (
                      <span className="text-2xl font-heading font-semibold text-slate-800">{p.name}</span>
                    )}
                  </div>
                  <span className="text-brand-accent font-bold tracking-widest uppercase text-[11px] mb-2">{p.partnership}</span>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-lg text-slate-600 mb-6">Quer saber qual solução se encaixa na sua empresa?</p>
              <Link
                href="/contato/"
                className="inline-block bg-slate-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-sky-700 transition-all shadow-sm text-[15px]"
              >
                Falar com um especialista
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
