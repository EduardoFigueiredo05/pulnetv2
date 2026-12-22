import React from 'react';

export const ServiceHaaSDiffs = () => {
  const differentials = [
    {
      title: "Segurança",
      desc: "Hardware sempre atualizado com as últimas correções de falhas de segurança lançadas pelos fabricantes.",
      icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
    },
    {
      title: "Escalabilidade",
      desc: "Planos de assinatura dinâmicos que se adaptam à realidade e ao tamanho da sua empresa de forma simples.",
      icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
    },
    {
      title: "Redução de Custos",
      desc: "Complexidade de aquisição deixada de lado, dando espaço a um valor único e previsível no fim do mês.",
      icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    {
      title: "Produtividade",
      desc: "Suporte especializado e atualização contínua dos equipamentos garante disponibilidade ininterrupta.",
      icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#00D4FF] font-bold tracking-widest uppercase text-sm mb-4 block">
            Vantagens Exclusivas
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Nossos Diferenciais
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {differentials.map((diff, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#00D4FF] hover:shadow-lg transition-all duration-300 group">
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center text-[#00D4FF] mb-6 group-hover:scale-110 transition-transform">
                {diff.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-xl mb-3">
                {diff.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {diff.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};