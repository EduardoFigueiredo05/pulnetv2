// Estrutura de soluções (v5) — fonte única para menu, rodapé, /servicos, home e sitemap.
// Para incluir, renomear ou reordenar uma solução, altere apenas este arquivo.

import type { IconName } from "@/components/atoms/Icons";

export interface SolutionPage {
  slug: string;
  /** Nome oficial da página (v5) */
  title: string;
  /** Nome mais curto para o menu, quando o oficial for longo */
  menuTitle?: string;
  /** Frase curta de apoio no menu */
  tagline: string;
  /** Texto curto da v5 */
  summary: string;
  /** Link de destino (por padrão /servicos/<slug>/) */
  href?: string;
  /** Item que apenas aponta para páginas de outra categoria (não gera rota própria) */
  shortcut?: boolean;
}

export interface SolutionCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: IconName;
  pages: SolutionPage[];
}

export const solutionHref = (p: SolutionPage) => p.href ?? `/servicos/${p.slug}/`;

export const categories: SolutionCategory[] = [
  {
    id: "gestao-de-ti",
    title: "Gestão de TI (Serviços Gerenciados)",
    shortTitle: "Gestão de TI",
    description:
      "A TI da sua empresa operada por uma equipe especializada, com processos definidos e atendimento em todos os níveis.",
    icon: "headset",
    pages: [
      {
        slug: "helpdesk-suporte-tecnico",
        title: "Helpdesk e Suporte Técnico N1 a N3",
        tagline: "Atendimento N1 a N3, remoto e presencial.",
        summary:
          "Uma equipe técnica à disposição da sua empresa, do atendimento ao usuário até a resolução de problemas complexos de infraestrutura. Todos os chamados são registrados em sistema de helpdesk, com acesso remoto controlado, histórico de atendimentos e base de conhecimento do seu ambiente.",
      },
      {
        slug: "suporte-avancado",
        title: "Suporte Avançado N2/N3",
        tagline: "Reforço técnico para equipes de TI internas.",
        summary:
          "Para empresas que já têm técnico ou equipe de TI interna: a Pulnet entra como retaguarda especializada nas demandas de maior complexidade, sem substituir quem já está lá.",
      },
      {
        slug: "gestao-proativa",
        title: "Gestão Proativa do Ambiente",
        tagline: "Atualizações e correções antes do problema.",
        summary:
          "Atuamos antes que o problema apareça. Acompanhamos servidores, estações, firewall, antivírus, backups e licenças de forma contínua, aplicando atualizações e correções. O resultado é menos indisponibilidade, mais continuidade do negócio e previsibilidade nos investimentos em TI.",
      },
      {
        slug: "monitoramento-infraestrutura",
        title: "Monitoramento de Infraestrutura",
        tagline: "Alertas automáticos e painéis de desempenho.",
        summary:
          "Monitoramento contínuo de servidores, firewalls, links de internet e demais ativos, com alertas automáticos e painéis de desempenho. Identificamos falhas, gargalos e degradações antes que afetem os usuários, permitindo ação rápida e planejamento de capacidade.",
      },
      {
        slug: "inventario-gestao-ativos",
        title: "Inventário e Gestão de Ativos",
        tagline: "Equipamentos, licenças e topologia documentados.",
        summary:
          "Saiba exatamente o que existe na sua empresa: computadores, servidores, equipamentos de rede e licenças. Mantemos o inventário atualizado, avaliamos o estado de cada equipamento e documentamos a topologia da rede, apoiando decisões de upgrade, substituição e orçamento.",
      },
      {
        slug: "processos-governanca-ti",
        title: "Processos e Governança de TI",
        tagline: "Rotinas padronizadas e documentadas.",
        summary:
          "Processos padronizados para preparação de computadores, entrada e saída de colaboradores e rotinas de manutenção do ambiente. Com procedimentos definidos e documentados, os atendimentos ganham agilidade, qualidade constante e menos retrabalho.",
      },
      {
        slug: "laboratorio-manutencao",
        title: "Laboratório de Manutenção",
        tagline: "Diagnóstico e reparo com ordem de serviço.",
        summary:
          "Laboratório próprio para diagnóstico e reparo de computadores e notebooks, com rastreabilidade de cada equipamento por ordem de serviço. A manutenção pode ser contratada por dispositivo e integrada ao contrato de suporte, centralizando tudo em um único fornecedor.",
      },
    ],
  },
  {
    id: "seguranca-da-informacao",
    title: "Segurança da Informação",
    shortTitle: "Segurança da Informação",
    description:
      "Proteção em camadas para reduzir o risco de ataques, vazamentos de dados e indisponibilidade.",
    icon: "shield",
    pages: [
      {
        slug: "firewall-gerenciado",
        title: "Firewall Gerenciado",
        tagline: "FortiGate e pfSense configurados e monitorados.",
        summary:
          "Seu firewall configurado, atualizado e monitorado por especialistas. Controlamos regras, VPNs, filtros de conteúdo e alterações de segurança, com registro e histórico de cada mudança. Trabalhamos com FortiGate, como parceiros Fortinet, e pfSense, da venda e implantação à gestão contínua.",
      },
      {
        slug: "protecao-endpoints",
        title: "Proteção de Endpoints (Antivírus, EDR e XDR)",
        menuTitle: "Proteção de Endpoints",
        tagline: "Antivírus, EDR e XDR gerenciados.",
        summary:
          "Antivírus instalado e esquecido não protege. Implantamos, configuramos e acompanhamos soluções com EDR e XDR, que detectam comportamentos suspeitos e respondem a ameaças avançadas, como ransomware. Gerenciamos políticas, alertas e atualizações com Bitdefender e Acronis.",
      },
      {
        slug: "seguranca-microsoft-365",
        title: "Segurança para Microsoft 365",
        tagline: "MFA, acesso condicional e proteção de contas.",
        summary:
          "Aplicação e acompanhamento das boas práticas de segurança do Microsoft 365: autenticação multifator (MFA), acesso condicional, proteção contra phishing, controle de compartilhamento e gestão de dispositivos. Reduza o risco de invasão de contas e de vazamento de dados, acidental ou intencional.",
      },
    ],
  },
  {
    id: "backup-e-continuidade",
    title: "Backup e Continuidade de Negócios",
    shortTitle: "Backup e Continuidade",
    description:
      "Seus dados protegidos e sua operação de volta ao ar rapidamente, mesmo após falhas, exclusões ou ataques de ransomware.",
    icon: "database",
    pages: [
      {
        slug: "backup-servidores",
        title: "Backup de Servidores e Máquinas Virtuais",
        menuTitle: "Backup de Servidores e VMs",
        tagline: "Imagem completa, bancos de dados e nuvem.",
        summary:
          "Backup de servidores físicos e máquinas virtuais, com imagem completa do sistema e cópia de bancos de dados. Várias execuções por dia, armazenamento em nuvem e retenção definida conforme a necessidade do negócio e as exigências de auditorias e certificações, como a ISO 9001.",
      },
      {
        slug: "backup-m365-google-workspace",
        title: "Backup de Microsoft 365 e Google Workspace",
        menuTitle: "Backup de M365 e Google Workspace",
        tagline: "E-mails e arquivos com cópia independente.",
        summary:
          "Cópia de segurança independente de e-mails, OneDrive, SharePoint, Teams e Google Drive. Recupere arquivos e mensagens apagados por engano ou de forma intencional, inclusive por colaboradores desligados, e mantenha acesso aos dados mesmo se perder o acesso ao tenant.",
      },
      {
        slug: "disaster-recovery",
        title: "Disaster Recovery",
        tagline: "Servidores de volta ao ar na nuvem.",
        summary:
          "Em caso de desastre, ataque de ransomware ou falha grave, seus servidores voltam a funcionar em minutos na nuvem do provedor de backup, com acesso via VPN. A operação continua enquanto o ambiente principal é recuperado.",
      },
    ],
  },
  {
    id: "computacao-em-nuvem",
    title: "Computação em Nuvem",
    shortTitle: "Computação em Nuvem",
    description:
      "Servidores e aplicações em nuvem com escalabilidade, segurança e gestão especializada.",
    icon: "cloud",
    pages: [
      {
        slug: "servidores-em-nuvem",
        title: "Servidores em Nuvem (Pulnet Cloud)",
        menuTitle: "Servidores em Nuvem",
        tagline: "Recursos escaláveis, sem investir em hardware.",
        summary:
          "Leve seus servidores para a nuvem e ajuste processamento, memória e armazenamento conforme a demanda. Ambiente com alta disponibilidade, firewall dedicado, integração com a rede local por VPN e controle de acesso, sem investimento em hardware.",
      },
      {
        slug: "migracao-nuvem",
        title: "Migração para Nuvem",
        tagline: "Do ambiente local para a nuvem, com planejamento.",
        summary:
          "Planejamos e executamos a migração do seu ambiente local para a nuvem: levantamento, plano de ação, testes e validação. As migrações são agendadas em horário que não prejudica a operação, com o menor tempo de parada possível.",
      },
      {
        slug: "gestao-nuvem",
        title: "Gestão do Ambiente em Nuvem",
        tagline: "Monitoramento, backup e acessos da sua nuvem.",
        summary:
          "Gerenciamento contínuo do ambiente em nuvem: monitoramento de disponibilidade e consumo de recursos, backup, atualizações, segurança e controle de acessos. Sua empresa usa a nuvem sem precisar de uma equipe interna dedicada a ela.",
      },
    ],
  },
  {
    id: "colaboracao-e-produtividade",
    title: "Colaboração e Produtividade",
    shortTitle: "Colaboração e Produtividade",
    description:
      "Ferramentas de trabalho, licenciamento e gestão de equipes com o melhor custo-benefício.",
    icon: "users",
    pages: [
      {
        slug: "microsoft-365",
        title: "Microsoft 365",
        tagline: "Licenças CSP, implantação e gestão.",
        summary:
          "Como parceiros Microsoft CSP, fornecemos as licenças, recomendamos o plano adequado a cada perfil de usuário e evitamos gastos com licenças ociosas. Também implantamos, migramos e gerenciamos todo o ambiente: Exchange Online, SharePoint, OneDrive, Teams, Entra ID, Intune, Defender e Azure.",
      },
      {
        slug: "google-workspace",
        title: "Google Workspace",
        tagline: "Licenças, console e migração de e-mail.",
        summary:
          "Como parceiros Google Workspace, fornecemos as licenças e recomendamos o plano adequado a cada perfil de usuário. Fazemos a gestão completa do ambiente, incluindo contas, grupos, políticas de segurança, controle de acessos e dispositivos, além de migrações de outros provedores de e-mail.",
      },
      {
        slug: "visory-prod",
        title: "Pulnet Visory Prod",
        tagline: "Indicadores de produtividade com transparência.",
        summary:
          "Visibilidade real da rotina de trabalho e da evolução das equipes, com transparência para os colaboradores e clareza para a gestão. Indicadores de produtividade para apoiar decisões, com monitoramento implantado com termo de ciência dos colaboradores e em conformidade com a LGPD.",
      },
    ],
  },
  {
    id: "infraestrutura-e-redes",
    title: "Infraestrutura e Redes",
    shortTitle: "Infraestrutura e Redes",
    description:
      "Redes, servidores e Wi-Fi projetados, implantados e gerenciados para funcionar sem interrupções.",
    icon: "network",
    pages: [
      {
        slug: "redes-corporativas",
        title: "Redes Corporativas",
        tagline: "Firewall, switches, VLAN e VPN entre filiais.",
        summary:
          "Projeto, implantação e gestão de redes corporativas: firewall, switches gerenciáveis, segmentação por VLAN, Wi-Fi e interligação de filiais por VPN. Trabalhamos com fabricantes reconhecidos, como Fortinet, TP-Link Omada, Intelbras e Ubiquiti UniFi, com monitoramento contínuo.",
      },
      {
        slug: "wifi-corporativo-hotspot",
        title: "Wi-Fi Corporativo e Hotspot",
        tagline: "Autenticação e rede de visitantes conforme a LGPD.",
        summary:
          "Wi-Fi corporativo e para visitantes com autenticação, controle de quem acessa a rede e políticas por perfil de usuário. Os registros de acesso são mantidos em conformidade com o Marco Civil da Internet e a LGPD, aproveitando a infraestrutura existente.",
      },
      {
        slug: "servidores-virtualizacao",
        title: "Servidores e Virtualização",
        tagline: "Windows Server, Linux e virtualização.",
        summary:
          "Implantação, migração e gestão de servidores físicos e virtuais, com Windows Server e Linux. Cuidamos do hardware, do sistema operacional, dos serviços (Active Directory, arquivos e aplicações) e da virtualização, com configurações que garantem desempenho, segurança e estabilidade.",
      },
      {
        slug: "haas",
        title: "Infraestrutura como Serviço (HaaS)",
        menuTitle: "HaaS (Hardware como Serviço)",
        tagline: "Rede e segurança com mensalidade fixa.",
        summary:
          "Firewall, switches gerenciáveis e Wi-Fi corporativo com mensalidade fixa e baixo investimento inicial. Implantação, gerenciamento e suporte inclusos no contrato. Ideal para novas operações e para renovar a infraestrutura sem imobilizar capital.",
      },
    ],
  },
  {
    id: "licenciamento-de-software",
    title: "Licenciamento de Software",
    shortTitle: "Licenciamento de Software",
    description:
      "Licenças originais dos principais fabricantes, com orientação para contratar apenas o necessário e manter a empresa regularizada.",
    icon: "key",
    pages: [
      {
        slug: "licencas-m365-google-workspace",
        title: "Microsoft 365 e Google Workspace",
        tagline: "Licenças via parceria CSP.",
        summary:
          "Licenças Microsoft 365 e Google Workspace por meio de parceria CSP, com recomendação do plano adequado a cada usuário e gestão de inclusões, cancelamentos e faturas.",
        href: "/servicos/microsoft-365/",
        shortcut: true,
      },
      {
        slug: "licencas-microsoft",
        title: "Licenças Microsoft para Estações e Servidores",
        menuTitle: "Licenças Microsoft",
        tagline: "Windows 11 Pro, Windows Server, CALs e RDS.",
        summary:
          "Windows 11 Pro, Windows Server, CALs de acesso e licenças de Área de Trabalho Remota (RDS) dimensionadas para o seu ambiente. Orientamos o modelo correto de licenciamento, por núcleo, usuário ou dispositivo, e ajudamos a manter o parque regularizado em caso de auditoria.",
      },
      {
        slug: "licencas-antivirus",
        title: "Licenças de Antivírus e EDR (Bitdefender e Kaspersky)",
        menuTitle: "Licenças de Antivírus e EDR",
        tagline: "Bitdefender GravityZone e Kaspersky.",
        summary:
          "Licenças Bitdefender GravityZone e Kaspersky para estações e servidores, no plano adequado ao nível de proteção que sua empresa precisa. Cuidamos das renovações e da implantação e, quando contratada, da gestão contínua da console.",
      },
      {
        slug: "licencas-acronis",
        title: "Licenças Acronis",
        tagline: "Acronis Cyber Protect Cloud por consumo.",
        summary:
          "Licenças Acronis Cyber Protect Cloud para backup, Disaster Recovery, proteção de endpoints e gerenciamento remoto, com cobrança conforme o consumo. Contratação avulsa ou integrada aos serviços de backup gerenciado da Pulnet.",
      },
      {
        slug: "licencas-fortinet",
        title: "Licenças Fortinet",
        tagline: "Serviços FortiGuard e suporte FortiCare.",
        summary:
          "Contratação e renovação das licenças do seu FortiGate: serviços de segurança FortiGuard (filtro web, antivírus, prevenção de intrusão e controle de aplicações) e suporte FortiCare. Indicamos o pacote adequado ao ambiente e acompanhamos os vencimentos para o firewall não ficar sem proteção atualizada.",
      },
    ],
  },
];

/** Todas as páginas que têm rota própria (exclui atalhos) */
export const allSolutionPages = categories.flatMap((c) =>
  c.pages.filter((p) => !p.shortcut).map((p) => ({ ...p, category: c }))
);

export const findSolution = (slug: string) => {
  const found = allSolutionPages.find((p) => p.slug === slug);
  if (!found) throw new Error(`Solução não encontrada em solutions.ts: ${slug}`);
  return found;
};

/** Modelos de contratação (bloco fora do menu de soluções) */
export const contractModels = [
  {
    id: "avulsas",
    title: "Soluções Avulsas",
    description:
      "Contrate apenas a solução de que sua empresa precisa, como backup, firewall gerenciado ou licenciamento, e amplie o escopo quando quiser.",
    href: "/servicos/",
    linkText: "Ver todas as soluções",
  },
  {
    id: "pulnet-360",
    title: "Pulnet 360° (Gestão Completa)",
    description:
      "Gestão completa da TI em contrato único: suporte, gestão proativa, segurança, backup, licenciamento e infraestrutura, com valor mensal previsível.",
    href: "/contato/",
    linkText: "Solicitar proposta",
    highlight: true,
  },
  {
    id: "haas",
    title: "HaaS (Hardware como Serviço)",
    description:
      "Equipamentos de rede e segurança com mensalidade fixa, incluindo implantação, gestão e suporte.",
    href: "/servicos/haas/",
    linkText: "Conhecer o HaaS",
  },
];

/** Parceiros (v5). Logos sem arquivo aparecem como texto até a imagem ser incluída em /public/imgs_logos. */
export const partners: {
  name: string;
  logo?: string;
  /** Texto exibido ao lado do logo quando o arquivo é só um ícone */
  logoText?: string;
  partnership: string;
  description: string;
}[] = [
  {
    name: "Microsoft",
    logo: "/imgs_logos/Microsoft_logo_(2012).webp",
    partnership: "Parceiro Microsoft CSP",
    description:
      "Fornecimento de licenças Microsoft 365 pelo programa Cloud Solution Provider (CSP), com implantação, migração e gestão do ambiente.",
  },
  {
    name: "Google Workspace",
    logo: "/imgs_logos/google-g.png",
    logoText: "Google Workspace",
    partnership: "Parceiro Google Workspace",
    description:
      "Fornecimento de licenças Google Workspace, gestão do console de administração e migração de outros provedores de e-mail.",
  },
  {
    name: "Fortinet",
    logo: "/imgs_logos/fortinet.png",
    partnership: "Parceiro Fortinet",
    description:
      "Venda, implantação e gestão de firewalls FortiGate, com as licenças de segurança FortiGuard e o suporte FortiCare.",
  },
  {
    name: "Acronis",
    logo: "/imgs_logos/acronis.png",
    partnership: "Parceiro Acronis",
    description:
      "Backup de servidores, máquinas virtuais, Microsoft 365 e Google Workspace, Disaster Recovery e proteção de endpoints com o Acronis Cyber Protect Cloud.",
  },
  {
    name: "Bitdefender",
    logo: "/imgs_logos/bitdefender.png",
    partnership: "Parceiro Bitdefender",
    description:
      "Licenciamento, implantação e gestão do Bitdefender GravityZone, com antivírus, EDR e XDR para estações e servidores.",
  },
  {
    name: "Kaspersky",
    logo: "/imgs_logos/kaspersky.png",
    partnership: "Parceiro Kaspersky",
    description: "Licenciamento e implantação de soluções Kaspersky para estações e servidores.",
  },
  {
    name: "TP-Link",
    logo: "/imgs_logos/TPLINK_Logo_2.webp",
    partnership: "Parceiro TP-Link",
    description:
      "Projetos de rede e Wi-Fi corporativo com a linha TP-Link Omada, com gerenciamento centralizado.",
  },
  {
    name: "Intelbras",
    partnership: "Parceiro Intelbras",
    description: "Equipamentos de rede e Wi-Fi Intelbras em projetos de infraestrutura corporativa.",
  },
];

/** Logos da faixa de parceiros (carrossel). Inclui a PRT Soluções, mantida a pedido. */
export const partnerLogos: { name: string; logo?: string; logoText?: string }[] = [
  ...partners.map(({ name, logo, logoText }) => ({ name, logo, logoText })),
  { name: "PRT Soluções", logo: "/imgs_logos/PRT Soluções - Horizontal - Principal.avif" },
];
