import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "helpdesk-suporte-tecnico",
  seo: {
    title: "Helpdesk e Suporte Técnico N1 a N3 | Pulnet Tecnologia",
    description:
      "Helpdesk N1 a N3 para empresas: chamados registrados, acesso remoto controlado, histórico de atendimentos e base de conhecimento. Remoto e presencial.",
  },
  hero: {
    subtitle: "Suporte ágil e organizado, do usuário à infraestrutura.",
    ctaText: "Solicitar atendimento",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Vantagens do helpdesk",
      title: "O que muda no dia a dia da sua empresa",
      items: [
        { icon: "clock", title: "Resolução Rápida", desc: "Chamados priorizados por impacto, para reduzir o tempo de parada de quem depende da TI para trabalhar." },
        { icon: "ticket", title: "Sistema de Chamados", desc: "Toda solicitação é registrada em sistema de helpdesk, com responsável, prazo e acompanhamento até o encerramento." },
        { icon: "lock", title: "Acesso Remoto Controlado", desc: "Atendimento remoto com ferramenta homologada, autorização do usuário e registro de cada sessão." },
        { icon: "book", title: "Base de Conhecimento", desc: "Soluções e procedimentos documentados sobre o seu ambiente para resolver mais rápido e com padrão as demandas do dia a dia." },
        { icon: "document", title: "Histórico de Atendimentos", desc: "Tudo o que foi feito em cada equipamento e usuário fica registrado e disponível para consulta." },
        { icon: "chart", title: "Relatórios e Métricas", desc: "Estatísticas de chamados, tempo médio de resolução e principais causas de incidentes." },
      ],
    },
    {
      type: "split",
      title: "Sua empresa já tem TI interna? A Pulnet reforça a equipe, sem substituí-la.",
      paragraphs: [
        "O helpdesk da Pulnet pode atender todos os níveis de suporte ou funcionar como retaguarda do seu técnico interno. Nesse modelo, ele continua sendo a referência do dia a dia e aciona a Pulnet quando a demanda exige mais profundidade técnica.",
        "No início do contrato, definimos juntos os critérios de escalonamento: que tipo de chamado sobe para a Pulnet, em que prazo e por qual canal. Assim ninguém fica em dúvida sobre quem resolve o quê.",
      ],
      callout: {
        icon: "refresh",
        title: "Atuação proativa",
        text: "Além de atender chamados, acompanhamos servidores, estações, firewall, antivírus, backups e licenças para agir antes que o problema chegue ao usuário.",
        href: "/servicos/gestao-proativa/",
        linkText: "Conheça a Gestão Proativa do Ambiente",
      },
      panelTitle: "O que você ganha com a Pulnet:",
      panelItems: [
        { title: "Ponto Único de Contato", desc: "Um só canal para reportar, acompanhar e resolver qualquer incidente de TI." },
        { title: "Atendimento em Todos os Níveis", desc: "Do atendimento ao usuário (N1) à resolução de problemas complexos de infraestrutura (N3)." },
        { title: "Visão Estratégica", desc: "Relatórios que transformam dados de suporte em decisões de negócio." },
        { title: "Escalabilidade", desc: "A estrutura de suporte acompanha o crescimento da sua empresa." },
      ],
    },
    {
      type: "included",
      intro: "Dimensionado para o porte do seu ambiente, o helpdesk da Pulnet inclui:",
      items: [
        "Atendimento N1, N2 e N3, do usuário à infraestrutura",
        "Suporte a sistemas operacionais, aplicativos de escritório e periféricos",
        "Acesso remoto controlado e atendimento presencial quando necessário",
        "Sistema de chamados com histórico de atendimentos",
        "Base de conhecimento do seu ambiente",
        "Gestão de serviços externos e de nuvem (provedores, sistemas e fornecedores)",
        "Planejamento anual da estrutura e das melhorias de TI",
        "Relatórios periódicos com estatísticas de chamados",
      ],
    },
    {
      type: "steps",
      eyebrow: "Transição planejada",
      title: "Entenda nosso processo de implantação e transição do suporte técnico",
      steps: [
        { title: "Diagnóstico e Levantamento", desc: "Mapeamos o ambiente atual, chamados em aberto, contratos vigentes e os pontos que mais geram problemas hoje." },
        { title: "Planejamento da Transição", desc: "Definimos um plano com cronograma claro para sair do suporte atual com o menor impacto possível na operação." },
        { title: "Implantação e Configuração", desc: "Central de atendimento, ferramentas de suporte e SLAs (prazos de atendimento acordados) configurados e testados antes de entrarem em operação." },
        { title: "Acompanhamento e Estabilização", desc: "Acompanhamos de perto as primeiras semanas, ajustando processos até a operação estabilizar." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o helpdesk da Pulnet.",
      items: [
        { q: "Qual é o horário de atendimento?", a: "O suporte funciona de segunda a sexta, das 8h às 18h. Os chamados podem ser abertos a qualquer momento pelo sistema de helpdesk, pelo e-mail suporte@pulnet.com.br ou pelo WhatsApp de suporte, e são tratados por ordem de prioridade dentro do horário de atendimento." },
        { q: "Como funciona o atendimento fora do horário comercial?", a: "Fora do horário, o atendimento é feito sob demanda e com agendamento. Antes de qualquer atuação, informamos o valor e só seguimos após a sua aprovação. Os alertas de monitoramento continuam ativos 24/7 e registram qualquer falha para tratamento." },
        { q: "Qual a diferença entre N1, N2 e N3?", a: "O Nível 1 (N1) cuida do atendimento ao usuário e das solicitações do dia a dia, como acessos, impressoras e aplicativos. O Nível 2 (N2) trata problemas que exigem investigação técnica mais aprofundada. O Nível 3 (N3) envolve especialistas acionados para questões críticas de infraestrutura, como servidores, rede e segurança." },
        { q: "O atendimento é apenas remoto ou também presencial?", a: "A maior parte do suporte é remota, o que acelera a resolução. Quando a situação exige, como em problemas de infraestrutura física, também fazemos atendimento presencial." },
        { q: "Como funciona a transição do meu suporte atual para a Pulnet?", a: "Começamos com um diagnóstico do ambiente e do modelo de suporte vigente. A partir daí, montamos um plano de transição com cronograma, migrando ferramentas, contatos e processos com o menor impacto possível na operação." },
        { q: "Recebo relatórios sobre os chamados e o desempenho do suporte?", a: "Sim. Enviamos relatórios periódicos com chamados abertos e resolvidos, tempo médio de resolução e principais causas de incidentes, informações que ajudam a orientar as decisões de TI da sua empresa." },
      ],
    },
  ],
  cta: {
    title: "Centralize o suporte da sua empresa em quem entende de TI.",
    text: "Fale com um especialista Pulnet e descubra como funciona a transição para o nosso helpdesk.",
    buttonText: "Solicitar atendimento",
  },
};

export default content;
