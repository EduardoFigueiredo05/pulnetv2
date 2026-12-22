import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "microsoft-365",
  seo: {
    title: "Microsoft 365: licenças CSP, implantação e gestão | Pulnet Tecnologia",
    description:
      "Parceiro Microsoft CSP: licenças Microsoft 365 no plano certo para cada usuário, implantação, migração e gestão de Exchange, SharePoint, Teams e Intune.",
  },
  hero: {
    title: "Seu Microsoft 365, explorado em todo o potencial.",
    subtitle: "Parceiro Microsoft CSP: licenças, implantação e gestão com um único fornecedor.",
    ctaText: "Otimizar meu ambiente 365",
    highlightBadge: "Parceiro Microsoft CSP",
    floatingIcons: [
      { src: "/logos-microsoft/outlook.png", position: "top-48 right-[8%]", rotate: -8, size: "md" },
      { src: "/logos-microsoft/teams.png", position: "top-36 right-[20%]", rotate: 6, delay: 0.6 },
      { src: "/logos-microsoft/excel.png", position: "top-72 right-[4%]", rotate: 10, delay: 1.2 },
      { src: "/logos-microsoft/onedrive.png", position: "top-[23rem] right-[22%]", rotate: -6, size: "md", delay: 1.8 },
      { src: "/logos-microsoft/power-bi.png", position: "top-[30rem] right-[10%]", rotate: 8, delay: 0.9 },
    ],
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Cobertura completa",
      title: "Um ambiente 365, todas as camadas sob o mesmo cuidado",
      items: [
        { icon: "mail", title: "Exchange Online", desc: "E-mails, calendários e contatos configurados, com migração de outros provedores e políticas de segurança." },
        { icon: "users", title: "Microsoft Teams", desc: "Equipes, canais e reuniões organizados por área, com regras de acesso para convidados." },
        { icon: "document", title: "Ambiente de Arquivos", desc: "Estrutura de pastas, bibliotecas e permissões no SharePoint e no OneDrive, pensada para facilitar a busca e o controle." },
        { icon: "building", title: "Personalização do SharePoint", desc: "Intranets e sites com a identidade visual da empresa e navegação pensada para o time realmente usar." },
        { icon: "key", title: "Microsoft Entra ID", desc: "Identidades, grupos, autenticação multifator e acesso condicional para proteger o login de cada colaborador." },
        { icon: "laptop", title: "Microsoft Intune", desc: "Computadores e celulares padronizados, com políticas, aplicativos e atualizações gerenciados remotamente." },
      ],
    },
    {
      type: "included",
      eyebrow: "Serviços",
      title: "O que fazemos no seu Microsoft 365",
      items: [
        "Gerenciamento do tenant: licenças, políticas globais e saúde do ambiente",
        "Implantação e migração de e-mails, arquivos e sistemas para a nuvem Microsoft",
        "Gestão de acessos: cada colaborador acessa apenas o que é pertinente à função",
        "Estrutura de pastas e bibliotecas no SharePoint",
        "Desenvolvimento de intranet no SharePoint",
        "Automação de processos com Power Automate",
        "Prevenção contra perda de dados (DLP) e políticas de retenção",
        "Suporte contínuo aos usuários e ao ambiente",
      ],
    },
    {
      type: "split",
      title: "Suas licenças Microsoft 365 direto com quem cuida do seu ambiente.",
      paragraphs: [
        "Como parceira Microsoft CSP (Cloud Solution Provider), a Pulnet fornece as licenças 365 da sua empresa, dos planos de e-mail e Office aos planos com Entra ID, Intune e segurança avançada.",
        "Recomendamos o plano adequado a cada perfil de usuário, revisamos licenças ociosas e cuidamos das inclusões, cancelamentos e faturas. Quem vende a licença é quem implanta, personaliza e protege o ambiente.",
      ],
      callout: {
        icon: "shield",
        title: "Camadas de segurança",
        text: "MFA, acesso condicional, proteção contra phishing, controle de compartilhamento e gestão de dispositivos.",
        href: "/servicos/seguranca-microsoft-365/",
        linkText: "Ver Segurança para Microsoft 365",
      },
      panelTitle: "Licenciamento com a Pulnet:",
      panelItems: [
        { title: "Um só fornecedor", desc: "Licenciamento e gestão do ambiente com o mesmo parceiro." },
        { title: "Plano certo por usuário", desc: "Sem pagar por recursos que não serão usados." },
        { title: "Revisão de licenças ociosas", desc: "Licenças de quem saiu ou não usa o recurso identificadas e ajustadas." },
        { title: "Gestão das faturas", desc: "Inclusões, cancelamentos e cobrança acompanhados pela Pulnet." },
      ],
    },
    {
      type: "steps",
      title: "Como trabalhamos o seu ambiente 365",
      steps: [
        { title: "Avaliação", desc: "Revisamos licenças, usuários, grupos, arquivos e configurações atuais." },
        { title: "Planejamento", desc: "Definimos estrutura, políticas e, se for o caso, o plano de migração." },
        { title: "Implantação", desc: "Configuramos e migramos com o menor impacto possível para os usuários." },
        { title: "Gestão contínua", desc: "Acompanhamos o ambiente, os usuários e as licenças no dia a dia." },
      ],
    },
    {
      type: "links",
      title: "Soluções que completam o Microsoft 365",
      items: [
        { icon: "database", title: "Backup de Microsoft 365", desc: "Cópia independente de e-mails, OneDrive, SharePoint e Teams.", href: "/servicos/backup-m365-google-workspace/" },
        { icon: "key", title: "Licenças Microsoft para Estações e Servidores", desc: "Windows 11 Pro, Windows Server, CALs e RDS.", href: "/servicos/licencas-microsoft/" },
        { icon: "shield", title: "Segurança para Microsoft 365", desc: "Boas práticas de segurança aplicadas e acompanhadas.", href: "/servicos/seguranca-microsoft-365/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Microsoft 365 com a Pulnet.",
      items: [
        { q: "Posso trazer minhas licenças atuais para a Pulnet?", a: "Sim. As assinaturas contratadas diretamente com a Microsoft ou com outro parceiro podem ser transferidas para a Pulnet, respeitando o vencimento e as regras de cada contrato. Avaliamos o melhor momento para a transição, sem interromper o uso." },
        { q: "Vocês migram meu ambiente atual ou só configuram um novo?", a: "Os dois. Se a empresa já usa o Microsoft 365, avaliamos o que existe e reorganizamos sem perder dados ou histórico. Se está começando agora, estruturamos o ambiente do zero." },
        { q: "O que é o Microsoft Entra ID?", a: "É o serviço de identidade e acesso da Microsoft (antigo Azure Active Directory). Ele controla quem pode fazer login, com quais permissões e sob quais condições de segurança." },
        { q: "Minha empresa já usa o 365, mas de forma desorganizada. Vocês resolvem?", a: "Sim. Revisamos grupos, permissões, sites do SharePoint e estrutura de arquivos, e reorganizamos tudo com um plano claro, minimizando o impacto no dia a dia." },
        { q: "Preciso comprar as licenças em outro lugar?", a: "Não. Como parceira Microsoft CSP, a Pulnet fornece as licenças e também implanta, administra e protege o ambiente." },
      ],
    },
  ],
  cta: {
    title: "Seu ambiente 365 merece mais do que a configuração padrão.",
    text: "Fale com um especialista Pulnet e descubra como estruturar, personalizar e proteger o seu Microsoft 365.",
    buttonText: "Falar com um especialista",
  },
};

export default content;
