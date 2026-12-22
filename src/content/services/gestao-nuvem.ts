import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "gestao-nuvem",
  seo: {
    title: "Gestão do Ambiente em Nuvem | Pulnet Tecnologia",
    description:
      "Gestão contínua do ambiente em nuvem: disponibilidade, consumo de recursos, backup, atualizações, segurança e controle de acessos.",
  },
  hero: {
    subtitle: "Sua empresa usa a nuvem sem precisar de uma equipe dedicada a ela.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Nuvem também precisa de gestão",
      title: "O que acontece com uma nuvem sem acompanhamento",
      items: [
        { icon: "money", title: "Custos que só crescem", desc: "Recursos superdimensionados ou esquecidos continuam sendo cobrados todo mês." },
        { icon: "refresh", title: "Servidores desatualizados", desc: "Estar na nuvem não aplica correções de segurança sozinho." },
        { icon: "lock", title: "Acessos sem controle", desc: "Portas abertas, senhas compartilhadas e usuários que não deveriam ter acesso." },
      ],
    },
    {
      type: "included",
      items: [
        "Monitoramento de disponibilidade com alertas automáticos",
        "Acompanhamento do consumo de processamento, memória e armazenamento",
        "Gestão das rotinas de backup",
        "Atualizações de sistema operacional e correções de segurança",
        "Regras de firewall e VPN do ambiente",
        "Controle de acessos e revisão de usuários",
        "Recomendações de ajuste de recursos e custos",
        "Relatórios periódicos do ambiente",
      ],
    },
    {
      type: "split",
      title: "Um parceiro cuidando do dia a dia da sua nuvem.",
      paragraphs: [
        "A Pulnet assume a operação do ambiente em nuvem: acompanha disponibilidade e consumo, aplica atualizações em janelas combinadas e mantém backup, firewall e acessos sob controle.",
        "Com os relatórios periódicos, a empresa sabe o que está usando, o que pode ser ajustado e quando é hora de ampliar recursos.",
      ],
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Disponibilidade", desc: "Falhas identificadas por alertas antes de afetarem os usuários." },
        { title: "Custos sob controle", desc: "Recursos dimensionados para o uso real." },
        { title: "Segurança", desc: "Atualizações, firewall e acessos revisados com frequência." },
        { title: "Sem equipe dedicada", desc: "A operação da nuvem fica com especialistas." },
      ],
    },
    {
      type: "links",
      title: "Soluções relacionadas",
      items: [
        { icon: "cloud", title: "Servidores em Nuvem (Pulnet Cloud)", desc: "O ambiente em nuvem da Pulnet, com firewall dedicado e VPN.", href: "/servicos/servidores-em-nuvem/" },
        { icon: "refresh", title: "Migração para Nuvem", desc: "Levantamento, plano, testes e migração agendada.", href: "/servicos/migracao-nuvem/" },
        { icon: "chart", title: "Monitoramento de Infraestrutura", desc: "Alertas automáticos e painéis de desempenho.", href: "/servicos/monitoramento-infraestrutura/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre a Gestão do Ambiente em Nuvem.",
      items: [
        { q: "Vocês gerenciam nuvens de outros provedores?", a: "A gestão é oferecida para ambientes na Pulnet Cloud. Ambientes em outros provedores são avaliados caso a caso." },
        { q: "As atualizações causam indisponibilidade?", a: "São aplicadas em janelas de manutenção combinadas com a empresa, com o menor impacto possível." },
        { q: "Quem responde a um alerta fora do horário comercial?", a: "Os alertas funcionam 24/7 e ficam registrados. A atuação da equipe é em horário comercial; fora dele, sob demanda, com agendamento e aprovação prévia do valor." },
      ],
    },
  ],
  cta: {
    title: "Deixe a operação da sua nuvem com especialistas.",
    text: "Fale com um especialista Pulnet e conheça a gestão do ambiente em nuvem.",
  },
};

export default content;
