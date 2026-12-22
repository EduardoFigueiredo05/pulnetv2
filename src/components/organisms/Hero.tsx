import React from 'react';
import Link from 'next/link';
import Image from 'next/image'; // 1. Importamos o componente de imagem

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Conteúdo em Texto */}
          <div className="text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              Gestão de Infraestrutura com <span className="text-[#00D4FF]">SLA Empresarial</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl leading-relaxed">
              Garantimos a resiliência operacional da sua empresa através de monitoramento proativo, governança de redes e arquitetura cloud de alta performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="#servicos" 
                className="inline-flex items-center justify-center px-6 py-3.5 font-bold text-slate-900 bg-[#00D4FF] hover:bg-[#00c2ea] rounded-md transition-colors shadow-sm"
              >
                Nossas Soluções
              </Link>
              <Link 
                href="#contato" 
                className="inline-flex items-center justify-center px-6 py-3.5 font-semibold text-slate-700 bg-white hover:bg-slate-50 rounded-md border border-slate-200 transition-colors"
              >
                Falar com Especialista
              </Link>
            </div>
          </div>
          
          {/* Espaço para Imagem Real */}
          <div className="flex justify-center lg:justify-end">
            {/* O container precisa ter 'relative' e 'overflow-hidden' para a imagem se comportar bem */}
            <div className="relative w-full max-w-lg aspect-square rounded-3xl shadow-xl overflow-hidden border border-slate-200">
               
               {/* 2. Aqui inserimos a sua imagem */}
               <Image 
                 src="/img_header.png" /* Substitua pelo nome exato do seu arquivo */
                 alt="Infraestrutura de TI Pulnet"
                 fill /* Faz a imagem preencher todo o container automaticamente */
                 className="object-cover" /* Impede que a imagem fique esticada/espremida */
                 priority /* Diz ao navegador para carregar essa imagem primeiro */
               />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};