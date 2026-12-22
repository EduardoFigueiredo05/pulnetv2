import React from "react";
import Link from "next/link";
import { Header } from "@/components/organisms/Header";
import { site } from "@/data/site";

export const metadata = {
  title: "Política de Privacidade | Pulnet Tecnologia",
  description:
    "Como a Pulnet Tecnologia coleta, usa, compartilha e protege os dados pessoais informados no site, e como exercer os seus direitos pela LGPD.",
  alternates: { canonical: "/politica-de-privacidade/" },
};

// Data da última revisão do texto. Atualize sempre que a política mudar.
const LAST_UPDATE = "20/12/2026";

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Quem somos",
    body: (
      <p>
        Esta política se aplica ao site www.pulnet.com.br, mantido pela{" "}
        {site.legalName}, inscrita no CNPJ {site.cnpj}, com sede na {site.address.full} (&quot;Pulnet&quot;). A Pulnet é a
        controladora dos dados pessoais coletados por meio deste site, nos termos da Lei Geral de Proteção de Dados
        Pessoais (Lei nº 13.709/2018 – LGPD).
      </p>
    ),
  },
  {
    title: "2. Quais dados coletamos",
    body: (
      <>
        <p>Coletamos apenas os dados que você nos informa voluntariamente pelo formulário de contato ou por e-mail e WhatsApp:</p>
        <ul>
          <li>nome;</li>
          <li>e-mail corporativo;</li>
          <li>empresa;</li>
          <li>telefone;</li>
          <li>solução de interesse e o conteúdo da mensagem enviada.</li>
        </ul>
        <p>
          O site não exige cadastro e não utiliza ferramentas próprias de análise de navegação ou de publicidade. A página de
          contato exibe um mapa do Google Maps, que pode registrar dados técnicos de navegação (como endereço IP) de acordo
          com a política de privacidade do Google.
        </p>
      </>
    ),
  },
  {
    title: "3. Para que usamos os dados",
    body: (
      <ul>
        <li>responder à sua solicitação de contato, proposta ou avaliação;</li>
        <li>entender a necessidade da sua empresa e apresentar as soluções adequadas;</li>
        <li>agendar reuniões e dar continuidade às negociações iniciadas por você;</li>
        <li>cumprir obrigações legais e regulatórias, quando aplicável.</li>
      </ul>
    ),
  },
  {
    title: "4. Base legal",
    body: (
      <p>
        Tratamos os seus dados com base no seu consentimento, manifestado no envio do formulário, e nos procedimentos
        preliminares relacionados a um contrato do qual a sua empresa poderá ser parte, a seu pedido (art. 7º, incisos I e V,
        da LGPD). Quando necessário, também tratamos dados para cumprir obrigação legal ou regulatória (art. 7º, II).
      </p>
    ),
  },
  {
    title: "5. Compartilhamento",
    body: (
      <>
        <p>A Pulnet não vende nem aluga dados pessoais. Os dados podem ser compartilhados somente com:</p>
        <ul>
          <li>fornecedores que nos apoiam na operação, como provedores de e-mail, hospedagem e sistemas de atendimento, que tratam os dados apenas para essa finalidade;</li>
          <li>autoridades públicas, quando houver obrigação legal ou ordem judicial.</li>
        </ul>
      </>
    ),
  },
  {
    title: "6. Por quanto tempo guardamos",
    body: (
      <p>
        Os dados são mantidos pelo tempo necessário para atender à sua solicitação e às negociações dela decorrentes. Se não
        houver contratação, os dados são eliminados em até 2 (dois) anos após o último contato, salvo se a lei exigir a guarda
        por prazo maior ou se você solicitar a eliminação antes disso.
      </p>
    ),
  },
  {
    title: "7. Seus direitos",
    body: (
      <>
        <p>Como titular dos dados, você pode, a qualquer momento e gratuitamente:</p>
        <ul>
          <li>confirmar se tratamos seus dados e ter acesso a eles;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>solicitar a anonimização, o bloqueio ou a eliminação de dados desnecessários ou tratados em desconformidade com a LGPD;</li>
          <li>solicitar a portabilidade dos dados;</li>
          <li>revogar o consentimento e solicitar a eliminação dos dados tratados com base nele;</li>
          <li>obter informações sobre com quem compartilhamos seus dados;</li>
          <li>apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</li>
        </ul>
      </>
    ),
  },
  {
    title: "8. Segurança",
    body: (
      <p>
        Adotamos medidas técnicas e administrativas para proteger os dados contra acessos não autorizados, perda, alteração
        ou divulgação indevida, como controle de acesso, comunicação criptografada e restrição do acesso aos profissionais
        que precisam dos dados para atender à sua solicitação.
      </p>
    ),
  },
  {
    title: "9. Encarregado pelo tratamento de dados",
    body: (
      <p>
        Para exercer seus direitos ou tirar dúvidas sobre esta política, fale com o nosso encarregado pelo tratamento de
        dados pessoais, <strong>{site.dpo.name}</strong>, pelo e-mail{" "}
        <a href={`mailto:${site.dpo.email}?subject=LGPD%20-%20Encarregado`}>{site.dpo.email}</a> (assunto &quot;LGPD –
        Encarregado&quot;) ou pelo telefone {site.phone.display}, {site.businessHours}.
      </p>
    ),
  },
  {
    title: "10. Alterações nesta política",
    body: (
      <p>
        Esta política pode ser atualizada para refletir mudanças no site, nos nossos processos ou na legislação. A data da
        última atualização está indicada no início desta página.
      </p>
    ),
  },
];

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative pt-44 pb-16 lg:pt-52 bg-[#020B1A] overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-[#00D4FF]/10 text-[#00D4FF] font-bold tracking-widest uppercase text-xs mb-6 border border-[#00D4FF]/20">
              LGPD
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-semibold text-white leading-tight mb-4 tracking-tight">
              Política de Privacidade
            </h1>
            <p className="text-slate-300">Última atualização: {LAST_UPDATE}</p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-slate-700 leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:my-4 [&_p]:my-3 [&_a]:text-sky-700 [&_a]:font-semibold hover:[&_a]:underline">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-2xl font-heading font-semibold text-slate-900 mb-3">{s.title}</h2>
                {s.body}
              </div>
            ))}
            <div className="border-t border-slate-200 pt-8">
              <Link href="/contato/" className="text-sky-700 font-bold hover:underline">
                Voltar para o contato &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
