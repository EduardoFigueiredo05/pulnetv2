import React from 'react';

export const ServicesHero = () => {
  return (
    <section className="relative pt-40 pb-24 bg-[#020B1A] flex items-center justify-center overflow-hidden">
      {/* Imagem de Fundo com Overlay Escuro */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#020B1A]/80 z-10"></div>
        {/* Substitua por uma imagem de servidores ou equipe de TI */}
        <div className="w-full h-full bg-slate-800 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center"></div>
      </div>

      <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
          Nossos Serviços
        </h1>
        <p className="text-lg md:text-xl text-slate-300">
          Soluções digitais e de infraestrutura abrangentes, adaptadas para o sucesso e a segurança da sua empresa.
        </p>
      </div>
    </section>
  );
};