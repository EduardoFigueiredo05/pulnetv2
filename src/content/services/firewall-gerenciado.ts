import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "firewall-gerenciado",
  seo: {
    title: "Firewall Gerenciado FortiGate e pfSense | Pulnet Tecnologia",
    description:
      "Firewall FortiGate ou pfSense configurado, atualizado e monitorado: regras, VPN, filtro de conteúdo e histórico de cada alteração. Parceiro Fortinet.",
  },
  hero: {
    subtitle: "Segurança de borda e controle do tráfego que entra e sai da sua rede.",
    ctaText: "Solicitar avaliação de segurança",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "O que protege sua rede",
      title: "Recursos que configuramos e mantemos no seu firewall",
      intro: "Muito além de um bloqueador de portas: FortiGate e pfSense reúnem um conjunto completo de ferramentas de segurança, que a Pulnet configura e acompanha para você.",
      items: [
        { icon: "shield", title: "Firewall Stateful de Borda", desc: "Filtragem que analisa o estado de cada conexão e bloqueia acessos indevidos antes que cheguem à rede interna." },
        { icon: "lock", title: "VPN entre Filiais e Acesso Remoto", desc: "Túneis criptografados (IPsec, SSL VPN ou OpenVPN) conectam filiais e colaboradores remotos com segurança." },
        { icon: "trending", title: "Controle de Banda e QoS", desc: "Priorização de aplicações críticas, como ERP, telefonia e videoconferência, sobre o tráfego não essencial." },
        { icon: "eye", title: "Prevenção de Intrusão (IDS/IPS)", desc: "Análise do tráfego em tempo real, com bloqueio automático de tentativas de invasão e comportamento malicioso." },
        { icon: "refresh", title: "Alta Disponibilidade", desc: "Firewalls em cluster com failover automático (HA no FortiGate, CARP no pfSense): se um equipamento falhar, o outro assume." },
        { icon: "document", title: "Registros e Relatórios", desc: "Visibilidade sobre acessos, tentativas bloqueadas e uso de internet, com histórico de cada alteração de regra." },
      ],
    },
    {
      type: "comparison",
      eyebrow: "Parceiros Fortinet",
      title: "FortiGate ou pfSense: qual escolher?",
      intro: "Trabalhamos com as duas plataformas, da venda e implantação à gestão contínua. A escolha depende do porte, da criticidade e do orçamento do ambiente.",
      columns: [
        {
          title: "FortiGate",
          subtitle: "Appliance Fortinet, com serviços de segurança por assinatura",
          highlight: true,
          items: [
            "Hardware dedicado com aceleração de segurança",
            "Filtro web, antivírus, IPS e controle de aplicações pelos serviços FortiGuard",
            "Suporte e garantia do fabricante (FortiCare)",
            "Indicado para ambientes com requisitos maiores de segurança e auditoria",
            "Venda, implantação, licenciamento e gestão pela Pulnet",
          ],
        },
        {
          title: "pfSense",
          subtitle: "Plataforma de firewall de código aberto",
          items: [
            "Sem custo de licença do software",
            "VPN, IDS/IPS, filtro de conteúdo (pfBlockerNG) e alta disponibilidade (CARP)",
            "Roda em appliance dedicado ou em servidor compatível",
            "Indicado para empresas que buscam bom custo-benefício",
            "Implantação e gestão pela Pulnet",
          ],
        },
      ],
      note: "Não sabe qual é o ideal? Avaliamos o ambiente e recomendamos a plataforma adequada antes de qualquer compra.",
    },
    {
      type: "split",
      title: "Seu firewall sob gestão de especialistas.",
      paragraphs: [
        "Um firewall instalado e esquecido perde eficácia com o tempo: regras se acumulam, o firmware fica desatualizado e as licenças vencem. Na gestão da Pulnet, cada alteração é solicitada, aplicada, registrada e documentada.",
        "Acompanhamos disponibilidade, uso de recursos e eventos de segurança, aplicamos atualizações de forma planejada e controlamos os vencimentos de licenças e suporte do fabricante.",
      ],
      callout: {
        icon: "key",
        title: "Licenças Fortinet",
        text: "Contratação e renovação dos serviços FortiGuard e do suporte FortiCare do seu FortiGate.",
        href: "/servicos/licencas-fortinet/",
        linkText: "Ver Licenças Fortinet",
      },
      panelTitle: "Vantagens do firewall gerenciado:",
      panelItems: [
        { title: "Bloqueio de Ameaças", desc: "Regras personalizadas e revisadas para barrar acessos não autorizados." },
        { title: "Controle de Tráfego", desc: "Prioridade para o que é essencial ao negócio." },
        { title: "Conexões Remotas Seguras", desc: "VPN configurada e gerenciada para filiais e colaboradores." },
        { title: "Histórico de Mudanças", desc: "Registro de quem pediu, o que mudou e quando, em cada regra." },
      ],
    },
    {
      type: "banner",
      title: "Firewall também disponível em HaaS.",
      text: "Tenha o firewall com mensalidade fixa, incluindo implantação, gestão e suporte, sem imobilizar capital na compra do equipamento.",
      cta: { text: "Conhecer o HaaS", href: "/servicos/haas/" },
    },
    {
      type: "logos",
      title: "Plataformas que implantamos e gerenciamos",
      items: [
        { name: "Fortinet FortiGate", logo: "/imgs_logos/logo-fortinet.png", note: "Parceiro Fortinet" },
        { name: "pfSense", logo: "/imgs_logos/pfsense-logo.png" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Firewall Gerenciado da Pulnet.",
      items: [
        { q: "O pfSense é confiável para uso corporativo?", a: "Sim. O pfSense é uma das plataformas de firewall de código aberto mais utilizadas, com recursos de nível corporativo como VPN, IDS/IPS e alta disponibilidade. A diferença está em como ele é implantado e mantido, e é aí que entra a gestão da Pulnet." },
        { q: "O FortiGate precisa de licença?", a: "O equipamento funciona como firewall sem assinatura, mas recursos como filtro web, antivírus, prevenção de intrusão, controle de aplicações e o suporte do fabricante dependem das licenças FortiGuard e FortiCare. Indicamos o pacote adequado e cuidamos das renovações." },
        { q: "Preciso trocar meu firewall atual?", a: "Nem sempre. Avaliamos o ambiente e, quando possível, aproveitamos o equipamento existente. A substituição só é recomendada quando o hardware compromete a segurança ou o desempenho." },
        { q: "O firewall substitui o antivírus ou o EDR?", a: "Não. O firewall protege a borda da rede, ou seja, o que entra e sai. O antivírus/EDR protege cada dispositivo. As duas camadas se complementam, e a Pulnet também oferece a proteção de endpoints." },
        { q: "Como funciona o suporte depois da implantação?", a: "O firewall fica sob monitoramento contínuo, com alertas automáticos 24/7. Ajustes de regras, atualizações e atendimento a incidentes são feitos em horário comercial, de segunda a sexta, das 8h às 18h; fora dele, sob demanda, com agendamento e aprovação prévia do valor." },
      ],
    },
  ],
  cta: {
    title: "Não deixe a porta de entrada da sua rede desprotegida.",
    text: "Fale com um especialista Pulnet e receba uma avaliação da segurança de borda da sua empresa.",
    buttonText: "Solicitar avaliação",
  },
};

export default content;
