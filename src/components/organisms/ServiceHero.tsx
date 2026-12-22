import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

/** Ícone flutuante decorativo no hero (ex.: apps do Microsoft 365). Visível apenas em telas grandes. */
export interface HeroFloatingIcon {
  src: string;
  /** Classes de posição do Tailwind, ex.: "top-28 right-[8%]" */
  position: string;
  rotate: number;
  size?: 'sm' | 'md';
  delay?: number;
}

interface ServiceHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  /** Selo extra ao lado da categoria (ex.: "Parceiro Microsoft CSP") */
  highlightBadge?: string;
  floatingIcons?: HeroFloatingIcon[];
}

export const ServiceHero = ({
  badge,
  title,
  subtitle,
  description,
  ctaText = "Falar com um Especialista",
  ctaHref = "/contato",
  highlightBadge,
  floatingIcons,
}: ServiceHeroProps) => {
  return (
    <section className="relative pt-44 pb-20 lg:pt-52 lg:pb-28 bg-[#020B1A] overflow-hidden">
      {/* Background Tech Minimalista */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-[#00D4FF]/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* Ícones flutuantes (opcionais) */}
      {floatingIcons && floatingIcons.length > 0 && (
        <>
          <style
            dangerouslySetInnerHTML={{
              __html: `@keyframes floatHeroTile{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}.hero-tile-bob{animation:floatHeroTile 6s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.hero-tile-bob{animation:none}}`,
            }}
          />
          {floatingIcons.map((icon) => {
            const px = icon.size === 'md' ? 64 : 56;
            return (
              <div
                key={icon.src}
                className={`hidden xl:block absolute ${icon.position} z-0`}
                style={{ transform: `rotate(${icon.rotate}deg)` }}
                aria-hidden="true"
              >
                <div
                  className={`hero-tile-bob ${icon.size === 'md' ? 'w-16 h-16 p-3' : 'w-14 h-14 p-2.5'} rounded-2xl bg-white shadow-2xl flex items-center justify-center`}
                  style={icon.delay ? { animationDelay: `${icon.delay}s` } : undefined}
                >
                  <Image src={icon.src} alt="" width={px} height={px} className="w-full h-full object-contain" />
                </div>
              </div>
            );
          })}
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={floatingIcons && floatingIcons.length > 0 ? 'max-w-3xl' : 'max-w-4xl'}>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-block py-1 px-3 rounded-full bg-[#00D4FF]/10 text-[#00D4FF] font-bold tracking-widest uppercase text-xs border border-[#00D4FF]/20">
              {badge}
            </span>
            {highlightBadge && (
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/5 border border-white/10 text-[#00D4FF] font-bold tracking-widest uppercase text-xs">
                <span className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5" aria-hidden="true">
                  <span className="bg-red-500 rounded-[1px]"></span>
                  <span className="bg-green-500 rounded-[1px]"></span>
                  <span className="bg-blue-500 rounded-[1px]"></span>
                  <span className="bg-amber-400 rounded-[1px]"></span>
                </span>
                {highlightBadge}
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-semibold text-white leading-tight mb-6 tracking-tight">
            {title}
          </h1>

          <h2 className="text-2xl font-heading font-semibold text-sky-400 mb-6">
            {subtitle}
          </h2>

          <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-3xl">
            {description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href={ctaHref}
              className="bg-[#00D4FF] text-[#020B1A] font-bold py-3.5 px-8 rounded-xl hover:bg-cyan-400 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#00D4FF]/20 text-[15px]"
            >
              {ctaText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
