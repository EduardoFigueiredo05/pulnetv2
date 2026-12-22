import React from 'react';
import Link from 'next/link';

// Definimos o que cada card precisa receber de informação
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string; // <-- Novo campo adicionado aqui!
}

export const ServiceCard = ({ title, description, icon, link }: ServiceCardProps) => {
  return (
    <div className="group border border-slate-200 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white">
      {/* Ícone com efeito sutil no hover */}
      <div className="w-14 h-14 rounded-xl bg-sky-50 flex items-center justify-center text-[#00D4FF] mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      
      <p className="text-slate-600 text-[15px] mb-6 leading-relaxed min-h-[70px]">
        {description}
      </p>
      
      {/* O href agora aponta para a propriedade dinâmica 'link' */}
      <Link href={link} className="text-[14px] font-bold text-sky-700 flex items-center gap-1 group-hover:underline">
        Saiba mais &rarr;
      </Link>
    </div>
  );
};