import React from 'react';
import Link from 'next/link';

export const HomeHero = () => {
  return (
    <section className="relative pt-44 pb-24 lg:pt-52 lg:pb-36 bg-[#020B1A] overflow-hidden">

      {/* Estilos e Keyframes customizados para a animação de infraestrutura */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1) translate(0px, 0px); opacity: 0.12; }
          50% { transform: scale(1.1) translate(15px, -15px); opacity: 0.22; }
        }
        @keyframes driftData {
          0% { transform: translateY(0px) translateX(0px); opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { transform: translateY(-160px) translateX(40px); opacity: 0; }
        }
        .animate-pulse-glow {
          animation: pulseGlow 10s ease-in-out infinite;
        }
        .animate-packet-1 { animation: driftData 7s linear infinite; animation-delay: 0s; }
        .animate-packet-2 { animation: driftData 10s linear infinite; animation-delay: 2.5s; }
        .animate-packet-3 { animation: driftData 8s linear infinite; animation-delay: 5s; }
      `}} />

      {/* BACKGROUND ANIMADO MINIMALISTA */}

      {/* 1. Malha de Grade Tecnológica (Representando servidores e redes) */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:45px_45px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,#000_60%,transparent_100%)]"></div>

      {/* 2. Névoa de Cloud em expansão orgânica lenta */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[650px] h-[650px] bg-[#00D4FF] rounded-full blur-[160px] pointer-events-none z-0 animate-pulse-glow"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[450px] h-[450px] bg-blue-600 rounded-full blur-[140px] pointer-events-none z-0 opacity-5"></div>

      {/* 3. Pacotes de Dados Flutuantes (Micro-pontos brilhantes subindo discretamente) */}
      <div className="absolute inset-0 z-0 pointer-events-none max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="absolute right-[15%] bottom-[35%] w-1.5 h-1.5 bg-[#00D4FF] rounded-full blur-[0.5px] animate-packet-1"></div>
        <div className="absolute left-[35%] bottom-[20%] w-1 h-1 bg-blue-400 rounded-full blur-[0.5px] animate-packet-2"></div>
        <div className="absolute right-[48%] bottom-[45%] w-1.5 h-1.5 bg-[#00D4FF] rounded-full blur-[0.5px] animate-packet-3"></div>
      </div>

      {/* CONTEÚDO PRINCIPAL (Preservado fielmente à imagem) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">


          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-semibold text-white leading-tight mb-8 tracking-tight">
            A infraestrutura de TI que sua empresa precisa para crescer,{' '}
            <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-blue-500">
              sem as dores de cabeça do dia a dia.
            </span>
          </h1>

          <p className="text-lg text-slate-300 mb-12 leading-relaxed max-w-3xl">
            Gestão de TI, segurança, backup, nuvem e Microsoft 365 ou Google Workspace com um único parceiro, do helpdesk à infraestrutura.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/contato/"
              className="bg-[#00D4FF] text-[#020B1A] font-bold py-4 px-8 rounded-xl hover:bg-cyan-400 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#00D4FF]/20 text-[15px]"
            >
              Falar com um Arquiteto de Soluções
            </Link>
            <Link
              href="#servicos"
              className="border border-slate-700 text-white font-medium py-4 px-8 rounded-xl hover:bg-white/5 hover:border-slate-500 transition-all text-[15px]"
            >
              Conhecer Nossos Pilares
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
