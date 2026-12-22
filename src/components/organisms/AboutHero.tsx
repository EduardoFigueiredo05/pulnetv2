import React from 'react';
import Link from 'next/link';

export const AboutHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-slate-50 overflow-hidden">
      {/* Elementos decorativos de fundo para dar um toque mais moderno */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-[#00D4FF]/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Coluna de Texto */}
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              Nossa Missão: Conectar Empresas ao Futuro da <span className="text-[#00D4FF]">Tecnologia</span>.
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed text-balance">
              Na Pulnet, acreditamos que a infraestrutura de TI não deve ser uma barreira, mas um propulsor para o crescimento do seu negócio. Projetamos e gerenciamos soluções corporativas com precisão técnica e suporte humanizado.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                href="#nossa-historia" 
                className="bg-[#00D4FF] text-[#020B1A] font-bold py-3 px-8 rounded hover:bg-cyan-400 hover:-translate-y-0.5 transition-all duration-300 shadow-lg shadow-cyan-500/30"
              >
                Nossa História
              </Link>
              <Link 
                href="#nossos-diferenciais" 
                className="bg-transparent text-slate-700 font-bold py-3 px-8 rounded border-2 border-slate-300 hover:border-slate-800 hover:text-slate-900 transition-all duration-300"
              >
                Nossos Diferenciais
              </Link>
            </div>
          </div>

          {/* Coluna de Imagem com layout diferenciado */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* Grid pattern background para a imagem */}
            <div className="absolute -inset-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNjYmQ1ZTEiLz48L3N2Zz4=')] opacity-50 z-0 mask-image:linear-gradient(to_bottom,white,transparent)"></div>
            
            <div className="relative z-10 bg-slate-900 rounded-3xl shadow-2xl aspect-[4/3] overflow-hidden border border-slate-800 flex items-center justify-center transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* Espaço para a foto (ex: Terra vista do espaço). Substitua por <Image /> do Next.js */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950"></div>
              <span className="text-slate-500 text-sm relative z-20">
                [ Inserir Imagem do Espaço aqui ]
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};