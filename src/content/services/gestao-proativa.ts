import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "gestao-proativa",
  seo: {
    title: "Gestão Proativa do Ambiente de TI | Pulnet Tecnologia",
    description:
      "Servidores, estações, firewall, antivírus, backups e licenças acompanhados de forma contínua, com atualizações, correções e relatórios periódicos.",
  },
  hero: {
    subtitle: "Atuamos antes que o problema chegue ao usuário.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Por que ser proativo",
      title: "Problemas que a gestão proativa evita",
      items: [
        { icon: "alert", title: "Falhas que ninguém percebeu", desc: "Disco cheio, backup que parou de rodar ou serviço travado só aparecem quando a operação já foi afetada." },
        { icon: "refresh", title: "Atualizações esquecidas", desc: "Sistemas sem correções de segurança abrem brechas conhecidas e exploradas por ataques." },
        { icon: "key", title: "Licenças vencidas", desc: "Antivírus, firewall ou software que expira sem aviso deixa a empresa desprotegida ou irregular." },
        { icon: "money", title: "Gastos imprevistos", desc: "Equipamentos que falham de repente geram compras de urgência, sem planejamento e mais caras." },
      ],
    },
    {
      type: "split",
      title: "Do suporte reativo à TI acompanhada todos os dias.",
      paragraphs: [
        "Na gestão proativa, a Pulnet acompanha continuamente os itens críticos do seu ambiente e aplica atualizações e correções de forma planejada, em vez de esperar um chamado para agir.",
        "Identificamos padrões de falha, tratamos causas recorrentes e registramos tudo o que foi feito. O resultado é menos indisponibilidade, mais continuidade do negócio e previsibilidade nos investimentos em TI.",
      ],
      callout: {
        icon: "chart",
        title: "Monitoramento com alertas automáticos",
        text: "A base da gestão proativa é o monitoramento contínuo de servidores, firewalls, links e demais ativos.",
        href: "/servicos/monitoramento-infraestrutura/",
        linkText: "Ver Monitoramento de Infraestrutura",
      },
      panelTitle: "O que acompanhamos:",
      panelItems: [
        { title: "Servidores e estações", desc: "Saúde do sistema, espaço em disco, serviços e atualizações." },
        { title: "Firewall e rede", desc: "Disponibilidade, firmware, regras e alterações de segurança." },
        { title: "Antivírus e backups", desc: "Proteção ativa em todos os equipamentos e rotinas de backup concluídas." },
        { title: "Licenças e contratos", desc: "Vencimentos, renovações e licenças sem uso." },
      ],
    },
    {
      type: "included",
      items: [
        "Acompanhamento contínuo de servidores, estações, firewall, antivírus, backups e licenças",
        "Rotina planejada de atualizações e correções de segurança",
        "Janelas de manutenção agendadas com a empresa",
        "Tratamento de causas recorrentes de chamados",
        "Controle de vencimentos de licenças e garantias",
        "Relatórios periódicos de saúde do ambiente",
        "Recomendações de melhoria e de investimento",
        "Registro de todas as intervenções no sistema de chamados",
      ],
    },
    {
      type: "steps",
      title: "Como implantamos a gestão proativa",
      steps: [
        { title: "Levantamento", desc: "Mapeamos os ativos, os serviços críticos e o estado atual de atualizações, backups e licenças." },
        { title: "Plano de Rotinas", desc: "Definimos o que será acompanhado, com que frequência e quais janelas de manutenção serão usadas." },
        { title: "Execução Contínua", desc: "Aplicamos atualizações e correções, acompanhamos alertas e tratamos pendências." },
        { title: "Relatórios e Revisão", desc: "Apresentamos a saúde do ambiente e revisamos as prioridades periodicamente." },
      ],
    },
    {
      type: "links",
      title: "Cada item acompanhado tem uma solução dedicada",
      items: [
        { icon: "server", title: "Servidores e Virtualização", desc: "Implantação, migração e gestão de servidores físicos e virtuais.", href: "/servicos/servidores-virtualizacao/" },
        { icon: "shield", title: "Firewall Gerenciado", desc: "FortiGate e pfSense configurados, atualizados e monitorados.", href: "/servicos/firewall-gerenciado/" },
        { icon: "lock", title: "Proteção de Endpoints", desc: "Antivírus, EDR e XDR com políticas e alertas gerenciados.", href: "/servicos/protecao-endpoints/" },
        { icon: "database", title: "Backup de Servidores e VMs", desc: "Imagem completa, bancos de dados e cópia em nuvem.", href: "/servicos/backup-servidores/" },
        { icon: "key", title: "Licenciamento de Software", desc: "Licenças Microsoft, antivírus, Acronis e Fortinet.", href: "/servicos/licencas-microsoft/" },
        { icon: "clipboard", title: "Inventário e Gestão de Ativos", desc: "Equipamentos, licenças e topologia documentados.", href: "/servicos/inventario-gestao-ativos/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre a Gestão Proativa do Ambiente.",
      items: [
        { q: "Qual a diferença entre gestão proativa e suporte?", a: "O suporte resolve o que o usuário relata. A gestão proativa acompanha o ambiente continuamente para identificar e corrigir problemas antes que gerem chamados ou paradas." },
        { q: "As atualizações podem atrapalhar o trabalho da equipe?", a: "As atualizações são aplicadas em janelas de manutenção combinadas com a empresa, com o menor impacto possível na operação. Atualizações críticas de segurança podem ter prioridade, sempre com aviso prévio." },
        { q: "O que acontece se um problema for detectado fora do horário comercial?", a: "Os alertas de monitoramento funcionam 24/7 e ficam registrados. A atuação da equipe acontece em horário comercial; fora dele, o atendimento é sob demanda, com agendamento e aprovação prévia do valor." },
        { q: "Recebo algum relatório?", a: "Sim. Os relatórios periódicos mostram a saúde do ambiente, as intervenções realizadas, os pontos de atenção e as recomendações de melhoria." },
      ],
    },
  ],
  cta: {
    title: "Pare de descobrir os problemas quando eles já pararam a operação.",
    text: "Fale com um especialista Pulnet e veja como a gestão proativa funciona no seu ambiente.",
  },
};

export default content;
