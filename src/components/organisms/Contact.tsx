'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { categories } from '@/data/solutions';
import { site } from '@/data/site';

const interestOptions = [
  ...categories.map((c) => c.shortTitle),
  'Pulnet 360° (Gestão Completa)',
  'HaaS (Hardware como Serviço)',
  'Outro assunto',
];

export const Contact = () => {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState(''); // Estado para o nome
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Envio: se houver um endpoint configurado em src/data/site.ts (formEndpoint), envia por POST.
  // Caso contrário (site estático sem serviço de formulário), abre o e-mail do visitante já preenchido.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { nome: name, email, empresa: company, telefone: phone, interesse: interest, mensagem: message, consentimento: consent };

    if (site.formEndpoint) {
      try {
        setStatus('sending');
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        setStatus(res.ok ? 'sent' : 'error');
      } catch {
        setStatus('error');
      }
      return;
    }

    const body = [
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Empresa: ${company}`,
      `Telefone: ${phone || '-'}`,
      `Solução de interesse: ${interest}`,
      '',
      message,
      '',
      'Declaro que li e concordo com a Política de Privacidade da Pulnet.',
    ].join('\n');
    window.location.href = `mailto:${site.emails.commercial}?subject=${encodeURIComponent(`Contato pelo site – ${interest}`)}&body=${encodeURIComponent(body)}`;
    setStatus('sent');
  };

  // Máscara de telefone
  const maskPhone = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(maskPhone(e.target.value));
  };

  // Função que bloqueia números no nome
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Aceita apenas letras (incluindo acentuadas) e espaços
    if (/^[a-zA-ZÀ-ÿ\s]*$/.test(value)) {
      setName(value);
    }
  };

  return (
    <section className="pt-40 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
            Vamos conversar sobre o seu próximo projeto de tecnologia.
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Nossa equipe de especialistas está pronta para projetar soluções escaláveis e seguras para a infraestrutura da sua empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Coluna da Esquerda: Formulário */}
          <div className="lg:col-span-7 bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Envie uma mensagem</h3>
              <span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-[#00D4FF]/10 text-sky-700 text-xs font-bold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Retorno em até 1 dia útil.
              </span>
            </div>

            {status === 'sent' ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 text-emerald-800 text-sm leading-relaxed">
                {site.formEndpoint
                  ? 'Recebemos sua mensagem. Nossa equipe comercial retorna em até 1 dia útil.'
                  : 'Abrimos o seu aplicativo de e-mail com a mensagem pronta. Basta enviá-la para concluir o contato. Se nada abriu, escreva para ' + site.emails.commercial + '.'}
              </div>
            ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <p className="text-xs text-slate-500">Campos marcados com <span className="text-red-500">*</span> são obrigatórios.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="ct-nome" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Nome Completo <span className="text-red-500">*</span></label>
                  <input
                    id="ct-nome"
                    type="text"
                    required
                    value={name}
                    onChange={handleNameChange}
                    placeholder="João Silva"
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:bg-white transition-all placeholder:text-slate-400"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="ct-email" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">E-mail Corporativo <span className="text-red-500">*</span></label>
                  <input id="ct-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="joao@empresa.com.br" className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:bg-white transition-all placeholder:text-slate-400" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="ct-empresa" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Empresa <span className="text-red-500">*</span></label>
                  <input id="ct-empresa" type="text" required value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Sua Empresa LTDA" className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:bg-white transition-all placeholder:text-slate-400" />
                </div>

                {/* Campo de Telefone com a Máscara */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="ct-telefone" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Telefone</label>
                  <input
                    id="ct-telefone"
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    maxLength={15} // Evita que o usuário digite mais números que o necessário
                    placeholder="(11) 99999-9999"
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:bg-white transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="ct-interesse" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Solução de interesse <span className="text-red-500">*</span></label>
                <select id="ct-interesse" required value={interest} onChange={(e) => setInterest(e.target.value)} className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:bg-white transition-all placeholder:text-slate-400">
                  <option value="" disabled>Selecione uma opção</option>
                  {interestOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="ct-mensagem" className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Mensagem <span className="text-red-500">*</span></label>
                <textarea id="ct-mensagem" required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Descreva brevemente a necessidade da sua empresa..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:bg-white transition-all placeholder:text-slate-400 resize-none"></textarea>
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-[#00D4FF] flex-shrink-0" />
                <span>
                  Li e concordo com a <Link href="/politica-de-privacidade/" target="_blank" className="text-sky-700 font-semibold hover:underline">Política de Privacidade</Link> e autorizo o contato da Pulnet sobre esta solicitação. <span className="text-red-500">*</span>
                </span>
              </label>

              {status === 'error' && (
                <p className="text-sm text-red-600">Não foi possível enviar agora. Tente novamente ou escreva para {site.emails.commercial}.</p>
              )}

              <button type="submit" disabled={status === 'sending'} className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-[15px] font-bold text-[#020B1A] bg-[#00D4FF] hover:bg-[#00c2ea] rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-[#00D4FF]/20 w-full md:w-auto disabled:opacity-60">
                {status === 'sending' ? 'Enviando...' : 'Enviar Solicitação'}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
            )}
          </div>

          {/* Coluna da Direita: Card Escuro e Mapa */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="bg-[#020B1A] rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D4FF]/5 rounded-full blur-3xl pointer-events-none"></div>
              
              <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Nossa Localização</h3>
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-[#00D4FF] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-0.5">Escritório Central</p>
                    <p className="text-white text-sm leading-relaxed">{site.address.line1}<br/>{site.address.line2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-[#00D4FF] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-0.5">Telefone Principal</p>
                    <a href={site.phone.href} className="text-white text-sm hover:text-[#00D4FF]">{site.phone.display}</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-[#00D4FF] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  </div>
                  <div>
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-0.5">Suporte WhatsApp</p>
                    <a href={site.whatsappSupport.href} target="_blank" rel="noopener noreferrer" className="text-white text-sm hover:text-[#00D4FF]">{site.whatsappSupport.display}</a>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800 relative z-10">
                <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-4">Redes Sociais</p>
                <div className="flex gap-3">
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2.5 rounded-xl text-white text-sm transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-slate-200 rounded-[2rem] h-56 overflow-hidden relative shadow-lg">
               <iframe title="Localização da Pulnet Tecnologia no mapa" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.447545367675!2d-46.64375992376044!3d-23.588289461244033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m2s0x0%3A0x0!2zMjPCsDM1JzE3LjgiUyA0NiwzOCcyOC42Ilc!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};