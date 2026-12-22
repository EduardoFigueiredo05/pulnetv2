import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/organisms/Header";
import { ServiceHero } from "@/components/organisms/ServiceHero";
import { Icon, WhatsAppIcon } from "@/components/atoms/Icons";
import { findSolution } from "@/data/solutions";
import { site } from "@/data/site";
import type { CardItem, Section, ServicePageContent } from "@/content/types";

// Modelo único das páginas de solução.
// Reproduz o visual das páginas de serviço que já existiam (hero escuro, cartões,
// painel escuro, etapas numeradas, FAQ em acordeão e chamada final), para que
// todas as soluções sigam o mesmo layout.

export function serviceMetadata(content: ServicePageContent): Metadata {
  return {
    title: content.seo.title,
    description: content.seo.description,
    alternates: { canonical: `/servicos/${content.slug}/` },
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      url: `/servicos/${content.slug}/`,
      type: "website",
      locale: "pt_BR",
      siteName: site.name,
    },
  };
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block">{children}</span>
);

const SectionHeader = ({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) => (
  <div className="text-center mb-16 max-w-3xl mx-auto">
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tracking-tight">{title}</h2>
    {intro && <p className="text-lg text-slate-600 mt-4 leading-relaxed">{intro}</p>}
  </div>
);

const gridCols = (n: number) => {
  if (n === 4) return "sm:grid-cols-2 lg:grid-cols-4";
  if (n === 2) return "sm:grid-cols-2";
  if (n === 1) return "max-w-xl mx-auto";
  return "sm:grid-cols-2 lg:grid-cols-3";
};

const CardGrid = ({ items, muted }: { items: CardItem[]; muted: boolean }) => (
  <div className={`grid grid-cols-1 ${gridCols(items.length)} gap-6`}>
    {items.map((item) => {
      const inner = (
        <>
          {item.icon && (
            <div className="w-12 h-12 bg-brand-accent rounded-xl flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
              <Icon name={item.icon} className="w-6 h-6" />
            </div>
          )}
          <h3 className="text-lg font-heading font-semibold text-slate-900 mb-2">{item.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
          {item.href && (
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-700">
              Saiba mais <Icon name="arrowRight" className="w-4 h-4" />
            </span>
          )}
        </>
      );
      const cls = `${muted ? "bg-white" : "bg-slate-50"} rounded-2xl p-7 border border-slate-200 hover:border-brand-accent hover:shadow-lg transition-all duration-300 group flex flex-col`;
      return item.href ? (
        <Link key={item.title} href={item.href} className={cls}>
          {inner}
        </Link>
      ) : (
        <div key={item.title} className={cls}>
          {inner}
        </div>
      );
    })}
  </div>
);

const CheckBullet = ({ dark = false }: { dark?: boolean }) => (
  <span
    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5 ${
      dark ? "bg-[#00D4FF]/10 text-[#00D4FF]" : "bg-brand-accent/10 text-brand-accent"
    }`}
  >
    <Icon name="check" className="w-4 h-4" />
  </span>
);

function renderSection(section: Section, index: number) {
  const muted = index % 2 === 1;
  const bg = muted ? "bg-slate-50" : "bg-white";
  const wrap = (children: React.ReactNode, extra = "") => (
    <section key={index} className={`py-24 ${bg} border-b border-slate-100 ${extra}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );

  switch (section.type) {
    case "cards":
      return wrap(
        <>
          <SectionHeader eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
          <CardGrid items={section.items} muted={muted} />
        </>
      );

    case "links":
      return wrap(
        <>
          <SectionHeader eyebrow={section.eyebrow ?? "Soluções relacionadas"} title={section.title} intro={section.intro} />
          <CardGrid items={section.items} muted={muted} />
        </>
      );

    case "split":
      return wrap(
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 mb-6 tracking-tight">
              {section.title}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-slate-600 leading-relaxed mb-6">
                {p}
              </p>
            ))}
            {section.callout && (
              <div className="bg-white border-l-4 border-brand-accent p-6 rounded-r-2xl shadow-sm mt-2">
                <h3 className="text-lg font-heading font-semibold text-slate-900 mb-2 flex items-center gap-2">
                  <Icon name={section.callout.icon ?? "headset"} className="w-6 h-6 text-brand-accent" />
                  {section.callout.title}
                </h3>
                <p className="text-slate-600 text-sm">{section.callout.text}</p>
                {section.callout.href && (
                  <Link href={section.callout.href} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:underline">
                    {section.callout.linkText ?? "Saiba mais"} <Icon name="arrowRight" className="w-4 h-4" />
                  </Link>
                )}
              </div>
            )}
          </div>
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D4FF]/10 rounded-full blur-3xl pointer-events-none"></div>
            <h3 className="text-2xl font-heading font-semibold text-white mb-8 relative z-10">{section.panelTitle}</h3>
            <ul className="space-y-6 relative z-10">
              {section.panelItems.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <CheckBullet dark />
                  <div>
                    <h4 className="text-white font-heading font-semibold">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "included":
      return wrap(
        <>
          <SectionHeader eyebrow={section.eyebrow ?? "Escopo"} title={section.title ?? "O que está incluso"} intro={section.intro} />
          <div className={`max-w-5xl mx-auto ${muted ? "bg-white" : "bg-slate-50"} border border-slate-200 rounded-3xl p-8 md:p-12`}>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckBullet />
                  <span className="text-slate-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      );

    case "steps": {
      const n = section.steps.length;
      return wrap(
        <>
          <SectionHeader eyebrow={section.eyebrow ?? "Como funciona"} title={section.title} intro={section.intro} />
          <div className={`grid grid-cols-1 md:grid-cols-2 ${n === 3 ? "lg:grid-cols-3" : n >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"} gap-10 relative`}>
            <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-1.5 bg-slate-200 rounded-full overflow-hidden z-0">
              <div className="w-full h-full bg-gradient-to-r from-transparent via-brand-accent to-transparent animate-flow-line-svc"></div>
            </div>
            {section.steps.map((step, i) => (
              <div key={step.title} className="relative text-center z-10">
                <div
                  className={`w-24 h-24 mx-auto border-4 border-white shadow-xl rounded-full flex items-center justify-center text-3xl font-heading font-semibold mb-6 ${
                    i === n - 1 ? "bg-brand-accent text-white" : "bg-white text-brand-accent"
                  }`}
                >
                  {i + 1}
                </div>
                <h3 className="text-lg font-heading font-semibold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </>,
        "overflow-hidden"
      );
    }

    case "logos":
      return wrap(
        <>
          <SectionHeader eyebrow={section.eyebrow ?? "Tecnologias e parceiros"} title={section.title} intro={section.intro} />
          <div className="flex flex-wrap justify-center gap-6">
            {section.items.map((item) => (
              <div
                key={item.name}
                className={`${muted ? "bg-white" : "bg-slate-50"} border border-slate-200 rounded-2xl px-8 py-6 min-w-[200px] flex flex-col items-center justify-center gap-3`}
              >
                {item.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.logo} alt={`Logo ${item.name}`} className="h-10 w-auto max-w-[160px] object-contain" />
                ) : (
                  <span className="text-lg font-heading font-semibold text-slate-800">{item.name}</span>
                )}
                {item.note && <span className="text-xs text-slate-500 text-center max-w-[180px]">{item.note}</span>}
              </div>
            ))}
          </div>
        </>
      );

    case "comparison":
      return wrap(
        <>
          <SectionHeader eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
          <div className={`grid grid-cols-1 ${section.columns.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"} gap-8 max-w-6xl mx-auto`}>
            {section.columns.map((col) => (
              <div
                key={col.title}
                className={`rounded-[2rem] p-8 md:p-10 border ${
                  col.highlight ? "bg-[#020B1A] border-cyan-950 text-white" : `${muted ? "bg-white" : "bg-slate-50"} border-slate-200`
                }`}
              >
                <h3 className={`text-2xl font-heading font-semibold mb-2 ${col.highlight ? "text-white" : "text-slate-900"}`}>{col.title}</h3>
                {col.subtitle && <p className={`text-sm mb-6 ${col.highlight ? "text-slate-400" : "text-slate-500"}`}>{col.subtitle}</p>}
                <ul className="space-y-4 mt-6">
                  {col.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <CheckBullet dark={col.highlight} />
                      <span className={`text-[15px] leading-relaxed ${col.highlight ? "text-slate-300" : "text-slate-700"}`}>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {section.note && <p className="text-center text-sm text-slate-500 mt-10 max-w-3xl mx-auto">{section.note}</p>}
        </>
      );

    case "banner":
      return (
        <section key={index} className="py-16 bg-[#020B1A] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00D4FF]/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="text-2xl md:text-3xl font-heading font-semibold text-white mb-3">{section.title}</h2>
              <p className="text-slate-300 max-w-2xl">{section.text}</p>
            </div>
            <Link
              href={section.cta.href}
              className="flex-shrink-0 bg-[#00D4FF] text-[#020B1A] font-bold py-3.5 px-8 rounded-xl hover:bg-cyan-400 transition-all text-[15px]"
            >
              {section.cta.text}
            </Link>
          </div>
        </section>
      );

    case "text":
      return wrap(
        <div className="max-w-3xl mx-auto">
          {section.eyebrow && <Eyebrow>{section.eyebrow}</Eyebrow>}
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 mb-6 tracking-tight">{section.title}</h2>
          {section.paragraphs.map((p) => (
            <p key={p} className="text-lg text-slate-600 leading-relaxed mb-5">
              {p}
            </p>
          ))}
        </div>
      );

    case "faq":
      return (
        <section key={index} className={`py-24 ${bg} border-b border-slate-100`}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-heading font-semibold text-slate-900 mb-4">Perguntas Frequentes</h2>
              {section.intro && <p className="text-lg text-slate-600">{section.intro}</p>}
            </div>
            <div className="space-y-4">
              {section.items.map((item) => (
                <details key={item.q} className="group border border-slate-200 rounded-2xl bg-white [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 font-bold">
                    <h3 className="text-[17px] font-heading font-semibold">{item.q}</h3>
                    <span className="relative h-5 w-5 shrink-0 text-sky-600">
                      <svg className="absolute inset-0 h-5 w-5 opacity-100 group-open:opacity-0 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                      <svg className="absolute inset-0 h-5 w-5 opacity-0 group-open:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" /></svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed text-sm">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
  }
}

export function ServicePage({ content }: { content: ServicePageContent }) {
  const solution = findSolution(content.slug);
  const faq = content.sections.find((s) => s.type === "faq");

  return (
    <>
      <Header />
      <main>
        <style
          dangerouslySetInnerHTML={{
            __html: `@keyframes flowLineSvc{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}.animate-flow-line-svc{animation:flowLineSvc 3s linear infinite}`,
          }}
        />

        <ServiceHero
          badge={solution.category.shortTitle}
          title={content.hero.title ?? solution.title}
          subtitle={content.hero.subtitle ?? solution.tagline}
          description={content.hero.description ?? solution.summary}
          ctaText={content.hero.ctaText ?? "Solicitar contato"}
          ctaHref="/contato/"
          highlightBadge={content.hero.highlightBadge}
          floatingIcons={content.hero.floatingIcons}
        />

        {content.sections.map((s, i) => renderSection(s, i))}

        {/* Chamada final */}
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[2.5rem] bg-slate-50 border border-slate-200 shadow-sm overflow-hidden p-10 md:p-16 text-center">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#00D4FF]/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-brand-accent mb-8">
                  <Icon name={solution.category.icon} className="w-8 h-8" />
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 mb-4 max-w-2xl">{content.cta.title}</h2>
                <p className="text-lg text-slate-600 max-w-xl mb-10">{content.cta.text}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/contato/"
                    className="bg-slate-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-sky-700 transition-all shadow-sm text-[15px]"
                  >
                    {content.cta.buttonText ?? "Solicitar contato"}
                  </Link>
                  <Link
                    href={site.whatsappSupport.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-slate-300 text-slate-900 font-bold py-4 px-8 rounded-xl hover:bg-white transition-all text-[15px] inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#2dd45b]" />
                    Falar no WhatsApp
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {faq && faq.type === "faq" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faq.items.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }),
            }}
          />
        )}
      </main>
    </>
  );
}
