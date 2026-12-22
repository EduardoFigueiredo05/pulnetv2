import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "servidores-em-nuvem",
  seo: {
    title: "Servidores em Nuvem (Pulnet Cloud) | Pulnet Tecnologia",
    description:
      "Servidores em nuvem com processamento, memória e armazenamento ajustáveis, firewall dedicado e VPN com a rede local. Preço em reais, impostos inclusos.",
  },
  hero: {
    subtitle: "Leve seus servidores para a nuvem, sem investimento em hardware.",
    ctaText: "Fazer uma cotação",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Por que levar para a nuvem",
      title: "Problemas que a nuvem resolve",
      items: [
        { icon: "server", title: "Servidor local envelhecendo", desc: "Troca de hardware cara e planejada às pressas quando o equipamento começa a falhar." },
        { icon: "bolt", title: "Energia e link como ponto único de falha", desc: "Uma queda no escritório deixa todos os sistemas indisponíveis." },
        { icon: "trending", title: "Recursos que não acompanham o negócio", desc: "Para crescer, é preciso comprar um servidor maior, mesmo que a necessidade seja temporária." },
      ],
    },
    {
      type: "split",
      title: "A transformação digital começa na base.",
      paragraphs: [
        "A Pulnet Cloud hospeda servidores, aplicações e serviços corporativos em uma estrutura com alta disponibilidade e proteção. Processamento, memória e armazenamento são ajustados conforme a demanda, com armazenamento padrão ou premium (SSD) de acordo com o desempenho necessário.",
        "Cada ambiente tem firewall dedicado, integração com a rede local por VPN IPSec e controle de acesso, sem investimento em hardware e com menos custos de infraestrutura física.",
      ],
      callout: {
        icon: "money",
        title: "Previsibilidade de investimentos",
        text: "Sem cobrança adicional por tráfego de dados, com preço em reais e impostos inclusos.",
      },
      panelTitle: "O que está incluso na arquitetura:",
      panelItems: [
        { title: "Servidores virtuais", desc: "Ambientes isolados e dimensionados para cada aplicação." },
        { title: "Expansão sob demanda", desc: "Aumente processamento, memória ou armazenamento quando precisar." },
        { title: "Firewall dedicado", desc: "Regras de segurança exclusivas para o seu ambiente." },
        { title: "Conectividade segura", desc: "VPN IPSec criptografada entre a nuvem e a rede local." },
        { title: "Alta disponibilidade", desc: "Infraestrutura redundante para reduzir paradas." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Complementos",
      title: "Serviços que completam o seu ambiente em nuvem",
      items: [
        { icon: "database", title: "Backup (adicional)", desc: "Rotinas de backup do ambiente em nuvem, contratadas à parte conforme a retenção desejada.", href: "/servicos/backup-servidores/" },
        { icon: "bolt", title: "Disaster Recovery", desc: "Plano de continuidade para servidores locais, com failover na nuvem.", href: "/servicos/disaster-recovery/" },
        { icon: "refresh", title: "Migração para Nuvem", desc: "Levantamento, plano, testes e migração agendada do ambiente local.", href: "/servicos/migracao-nuvem/" },
        { icon: "chart", title: "Gestão do Ambiente em Nuvem", desc: "Monitoramento, atualizações, segurança e controle de acessos.", href: "/servicos/gestao-nuvem/" },
      ],
    },
    {
      type: "steps",
      title: "Do levantamento ao servidor no ar",
      steps: [
        { title: "Levantamento", desc: "Entendemos sistemas, usuários e recursos necessários." },
        { title: "Dimensionamento", desc: "Definimos processamento, memória, armazenamento e rede." },
        { title: "Provisionamento", desc: "Criamos o ambiente, o firewall e a VPN com a rede local." },
        { title: "Migração e validação", desc: "Migramos os dados e validamos o funcionamento com a equipe." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre os Servidores em Nuvem da Pulnet.",
      items: [
        { q: "Onde ficam os dados?", a: "Em data centers no Brasil, operados pelo fornecedor de infraestrutura da Pulnet Cloud, com acesso restrito e controle de acesso ao ambiente." },
        { q: "Posso levar meu ERP para a nuvem?", a: "Na maioria dos casos, sim. Avaliamos os requisitos do sistema e o modo de acesso dos usuários, e validamos com o fornecedor do ERP quando necessário." },
        { q: "Como acesso o servidor?", a: "Pela VPN entre a nuvem e a rede da empresa, como se o servidor estivesse no escritório, ou por acesso remoto seguro para usuários externos, conforme a necessidade." },
        { q: "E se eu precisar de mais recursos?", a: "Processamento, memória e armazenamento podem ser ampliados sob demanda, sem troca de equipamento." },
        { q: "O backup está incluso?", a: "Não. O backup é um serviço adicional, dimensionado conforme o volume de dados e a retenção desejada." },
      ],
    },
  ],
  cta: {
    title: "Seus servidores na nuvem, com custo previsível.",
    text: "Fale com um especialista Pulnet e receba uma proposta dimensionada para o seu ambiente.",
    buttonText: "Fazer uma cotação",
  },
};

export default content;
