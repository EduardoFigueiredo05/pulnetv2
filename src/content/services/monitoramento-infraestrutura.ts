import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "monitoramento-infraestrutura",
  seo: {
    title: "Monitoramento de Infraestrutura de TI | Pulnet Tecnologia",
    description:
      "Monitoramento contínuo de servidores, firewalls e links de internet, com alertas automáticos 24/7 e painéis de desempenho para agir antes do impacto.",
  },
  hero: {
    subtitle: "Falhas e gargalos identificados antes de chegarem ao usuário.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Sem visibilidade, a TI só reage",
      title: "Problemas que o monitoramento antecipa",
      items: [
        { icon: "globe", title: "Queda de link de internet", desc: "A operadora caiu e ninguém sabe se o problema é na empresa ou no provedor." },
        { icon: "server", title: "Servidor sem recurso", desc: "Disco, memória ou processamento no limite deixam sistemas lentos até pararem de vez." },
        { icon: "shield", title: "Firewall instável", desc: "Reinicializações e alto uso de recursos derrubam a navegação e as VPNs." },
        { icon: "trending", title: "Crescimento sem planejamento", desc: "Sem histórico de uso, upgrades são decididos no susto e não com dados." },
      ],
    },
    {
      type: "split",
      title: "Seus ativos acompanhados de forma contínua.",
      paragraphs: [
        "Servidores, firewalls, links de internet, switches e demais ativos ficam conectados à plataforma de monitoramento da Pulnet, que acompanha disponibilidade, desempenho e consumo de recursos em tempo real.",
        "Quando um indicador sai do padrão, um alerta automático é gerado e registrado. A equipe analisa e atua para corrigir a falha, o gargalo ou a degradação antes que ela afete os usuários.",
      ],
      callout: {
        icon: "clock",
        title: "E fora do horário comercial?",
        text: "Os alertas funcionam 24/7. A atuação da equipe acontece de segunda a sexta, das 8h às 18h; fora desse horário, o atendimento é sob demanda, com agendamento e aprovação prévia do valor.",
      },
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Alertas automáticos", desc: "Quedas de link, falhas de hardware e uso excessivo de recursos notificados na hora." },
        { title: "Painéis de desempenho", desc: "Disponibilidade, uso de banda e saúde dos equipamentos em um só lugar." },
        { title: "Histórico para decisões", desc: "Dados de uso que embasam o planejamento de capacidade e os upgrades." },
        { title: "Relatórios periódicos", desc: "Resumo de disponibilidade, incidentes e pontos de atenção do ambiente." },
      ],
    },
    {
      type: "included",
      items: [
        "Monitoramento de servidores físicos e virtuais",
        "Monitoramento de firewalls, switches e access points",
        "Disponibilidade e qualidade dos links de internet",
        "Uso de processamento, memória, disco e banda",
        "Alertas automáticos 24/7 com registro no sistema de chamados",
        "Painéis de desempenho do ambiente",
        "Relatórios periódicos de disponibilidade e capacidade",
        "Apoio ao planejamento de upgrades e substituições",
      ],
    },
    {
      type: "steps",
      title: "Como o monitoramento é implantado",
      steps: [
        { title: "Mapeamento dos ativos", desc: "Levantamos os equipamentos e serviços críticos e o que precisa ser acompanhado em cada um." },
        { title: "Configuração dos alertas", desc: "Definimos os limites de cada indicador e quem é notificado em cada situação." },
        { title: "Painéis e relatórios", desc: "Montamos os painéis de desempenho e a periodicidade dos relatórios." },
        { title: "Ajuste contínuo", desc: "Refinamos os alertas para reduzir falsos positivos e acompanhar o crescimento do ambiente." },
      ],
    },
    {
      type: "links",
      title: "Monitoramento integrado às demais soluções",
      items: [
        { icon: "refresh", title: "Gestão Proativa do Ambiente", desc: "Atualizações e correções aplicadas a partir do que o monitoramento identifica.", href: "/servicos/gestao-proativa/" },
        { icon: "network", title: "Redes Corporativas", desc: "Projeto, implantação e gestão de firewall, switches, VLAN e VPN.", href: "/servicos/redes-corporativas/" },
        { icon: "shield", title: "Firewall Gerenciado", desc: "FortiGate e pfSense configurados, atualizados e monitorados.", href: "/servicos/firewall-gerenciado/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Monitoramento de Infraestrutura.",
      items: [
        { q: "O monitoramento é 24 horas?", a: "Sim, a coleta de dados e os alertas automáticos funcionam 24 horas por dia, 7 dias por semana. A atuação da equipe acontece em horário comercial, de segunda a sexta, das 8h às 18h; fora dele, sob demanda, com agendamento e aprovação prévia do valor." },
        { q: "O que é monitorado em um link de internet?", a: "Disponibilidade, latência, perda de pacotes e uso de banda. Com isso, sabemos se uma lentidão vem da rede interna ou do provedor e temos dados para acionar a operadora." },
        { q: "Preciso instalar algum equipamento?", a: "Na maioria dos casos, não. O monitoramento usa agentes leves e protocolos de gerência dos próprios equipamentos. Se for necessário um coletor local, isso é avaliado no levantamento." },
        { q: "Consigo ver os painéis?", a: "Os indicadores principais são apresentados nos relatórios periódicos. O acesso aos painéis pode ser combinado conforme o contrato." },
      ],
    },
  ],
  cta: {
    title: "Saiba o que está acontecendo no seu ambiente antes do usuário reclamar.",
    text: "Fale com um especialista Pulnet e veja como funciona o monitoramento para a sua estrutura.",
  },
};

export default content;
