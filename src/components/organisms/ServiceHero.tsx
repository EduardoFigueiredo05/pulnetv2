import React from 'react';
import Link from 'next/link';

interface ServiceHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
}

export const ServiceHero = ({
  badge,
  title,
  subtitle,
  description,
  ctaText = "Falar com um Especialista",
  ctaHref = "/contato",
}: ServiceHeroProps) => {
  return (
    <section className="relative pt-44 pb-20 lg:pt-52 lg:pb-28 bg-[#020B1A] overflow-hidden">
      {/* Background Tech Minimalista */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-[#00D4FF]/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <span className="inline-block py-1 px-3 rounded-full bg-[#00D4FF]/10 text-[#00D4FF] font-bold tracking-widest uppercase text-xs mb-6 border border-[#00D4FF]/20">
            {badge}
          </span>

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
