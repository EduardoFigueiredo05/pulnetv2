import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "servidores-virtualizacao",
  seo: {
    title: "Servidores e Virtualização | Pulnet Tecnologia",
    description:
      "Implantação, migração e gestão de servidores Windows Server e Linux, Active Directory, arquivos e aplicações, com virtualização VMware, Hyper-V e Proxmox.",
  },
  hero: {
    subtitle: "Servidores físicos e virtuais com desempenho, segurança e estabilidade.",
    ctaText: "Falar com especialistas",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "O que cuidamos",
      title: "Do hardware aos serviços",
      items: [
        { icon: "server", title: "Hardware", desc: "Venda consultiva, dimensionamento e instalação do servidor adequado ao seu momento." },
        { icon: "cpu", title: "Sistema Operacional", desc: "Windows Server e Linux instalados, atualizados e configurados com boas práticas de segurança." },
        { icon: "users", title: "Active Directory", desc: "Usuários, grupos, políticas e permissões centralizados no domínio." },
        { icon: "document", title: "Arquivos e Aplicações", desc: "Servidores de arquivos com permissões por setor e servidores para os sistemas da empresa." },
        { icon: "layers", title: "Virtualização", desc: "Vários servidores virtuais em um mesmo equipamento, com VMware, Hyper-V ou Proxmox." },
        { icon: "refresh", title: "Gestão Contínua", desc: "Atualizações, monitoramento e acompanhamento da saúde dos servidores." },
      ],
    },
    {
      type: "split",
      title: "Desempenho sob medida para a sua operação.",
      paragraphs: [
        "Começamos pela venda consultiva: entendemos os sistemas, o número de usuários e o crescimento previsto para indicar o servidor e a plataforma de virtualização adequados.",
        "Depois, cuidamos da implantação, da migração dos dados e da gestão contínua, com configurações pensadas para desempenho, segurança e estabilidade.",
      ],
      callout: {
        icon: "key",
        title: "Licenças Windows Server e CALs",
        text: "Dimensionamos o licenciamento por núcleo e as CALs de acesso do seu ambiente.",
        href: "/servicos/licencas-microsoft/",
        linkText: "Ver Licenças Microsoft",
      },
      panelTitle: "Principais vantagens:",
      panelItems: [
        { title: "Desempenho", desc: "Servidor dimensionado para as cargas de trabalho reais." },
        { title: "Controle dos dados", desc: "Dados e sistemas no seu ambiente, com acesso controlado." },
        { title: "Melhor uso do hardware", desc: "Virtualização para consolidar servidores e facilitar a recuperação." },
        { title: "Suporte e manutenção", desc: "Atualizações e acompanhamento contínuo pela Pulnet." },
      ],
    },
    {
      type: "steps",
      title: "Como conduzimos um projeto de servidores",
      steps: [
        { title: "Levantamento", desc: "Sistemas, usuários, volume de dados e servidores existentes." },
        { title: "Projeto", desc: "Hardware, sistema operacional, virtualização, licenças e backup." },
        { title: "Implantação e Migração", desc: "Instalação, configuração e migração dos dados em janela agendada." },
        { title: "Gestão", desc: "Atualizações, monitoramento e suporte contínuo." },
      ],
    },
    {
      type: "links",
      title: "Soluções relacionadas",
      items: [
        { icon: "database", title: "Backup de Servidores e VMs", desc: "Imagem completa, bancos de dados e cópia em nuvem.", href: "/servicos/backup-servidores/" },
        { icon: "cloud", title: "Servidores em Nuvem", desc: "A alternativa sem hardware local.", href: "/servicos/servidores-em-nuvem/" },
        { icon: "chart", title: "Monitoramento de Infraestrutura", desc: "Alertas automáticos e painéis de desempenho.", href: "/servicos/monitoramento-infraestrutura/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre servidores e virtualização.",
      items: [
        { q: "Servidor local ou na nuvem: qual escolher?", a: "Depende dos sistemas, da qualidade do link de internet, do orçamento e da necessidade de acesso externo. Avaliamos os dois cenários e recomendamos o mais adequado, inclusive modelos híbridos." },
        { q: "Posso aproveitar meu servidor atual?", a: "Se o equipamento estiver em bom estado e atender à demanda, sim. A avaliação considera idade, garantia, desempenho e suporte do fabricante." },
        { q: "Como é feita a migração para um novo servidor?", a: "Planejamos a ordem de migração, testamos o novo ambiente e executamos a virada em janela agendada, com o menor impacto possível e plano de retorno definido." },
        { q: "Qual plataforma de virtualização vocês usam?", a: "Trabalhamos com VMware, Hyper-V e Proxmox. A escolha considera custo de licenciamento, recursos necessários e o ambiente existente." },
      ],
    },
  ],
  cta: {
    title: "Servidores dimensionados e gerenciados para a sua operação.",
    text: "Fale com um especialista Pulnet e planeje o seu próximo projeto de servidores.",
  },
};

export default content;
