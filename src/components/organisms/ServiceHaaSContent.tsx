import React from 'react';

export const ServiceHaaSContent = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Coluna da Esquerda: Texto Principal */}
          <div className="prose prose-lg prose-slate max-w-none">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Mantenha-se atualizado sem descapitalizar sua empresa.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Na era da tecnologia em constante evolução, manter-se atualizado com o hardware adequado pode ser uma tarefa desafiadora. Em vez de investir grandes quantias em equipamentos caros, você pode usufruir dos mais recentes dispositivos e tecnologias por meio do nosso modelo <strong>Hardware as a Service (HaaS)</strong>.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Nossa oferta inclui uma ampla gama de hardware de qualidade, desde appliances para firewall, servidores, dispositivos de rede até Wi-Fi hotspot, com opções personalizáveis para a necessidade da sua empresa.
            </p>

            {/* Caixa de Destaque */}
            <div className="bg-slate-50 border-l-4 border-[#00D4FF] p-6 rounded-r-2xl shadow-sm my-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                <svg className="w-6 h-6 text-[#00D4FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Gestão 360 Graus Integrada
              </h4>
              <p className="text-slate-600 text-sm m-0">
                Além de fornecer o hardware, cuidamos da instalação, configuração, monitoramento proativo, suporte técnico e substituição imediata de equipamentos defeituosos.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Card Escuro */}
          <div className="bg-[#020B1A] rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              O que está incluso no HaaS:
            </h3>
            
            <ul className="space-y-6 relative z-10">
              {[
                { title: 'Appliances de Firewall', desc: 'Equipamentos de segurança de borda atualizados.' },
                { title: 'Servidores de Alta Performance', desc: 'Poder de processamento físico sob demanda.' },
                { title: 'Dispositivos de Rede', desc: 'Switches e roteadores gerenciados.' },
                { title: 'Wi-Fi Hotspot', desc: 'Cobertura sem fio corporativa e estável.' },
                { title: 'Substituição Expressa', desc: 'Troca imediata de equipamentos com defeito.' },
                { title: 'Foco no seu Core Business', desc: 'Tranquilidade para você focar no crescimento.' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] mt-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};