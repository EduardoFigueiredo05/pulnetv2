import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "google-workspace",
  seo: {
    title: "Google Workspace: licenças, gestão e migração | Pulnet Tecnologia",
    description:
      "Parceiro Google Workspace: licenças no plano certo para cada usuário, gestão do console, segurança, dispositivos e migração de outros provedores de e-mail.",
  },
  hero: {
    subtitle: "Licenças, gestão e migração com um parceiro Google Workspace.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Problemas comuns",
      title: "Quando o Google Workspace precisa de gestão",
      items: [
        { icon: "money", title: "Plano inadequado", desc: "Todos os usuários no mesmo plano, pagando por recursos que nem todos usam." },
        { icon: "users", title: "Contas sem controle", desc: "Ex-colaboradores ativos, grupos desatualizados e administradores em excesso." },
        { icon: "link", title: "Compartilhamento aberto", desc: "Arquivos do Drive acessíveis a qualquer pessoa com o link." },
        { icon: "mail", title: "Migração travada", desc: "Troca de provedor de e-mail adiada por medo de perder mensagens." },
      ],
    },
    {
      type: "included",
      items: [
        "Fornecimento de licenças e recomendação do plano por perfil de usuário",
        "Gestão de inclusões, cancelamentos e faturas",
        "Administração do console: contas, grupos e unidades organizacionais",
        "Políticas de segurança: verificação em duas etapas e regras de senha",
        "Controle de compartilhamento no Google Drive",
        "Gestão de dispositivos móveis e computadores",
        "Migração de outros provedores de e-mail",
        "Suporte aos usuários e ao ambiente",
      ],
    },
    {
      type: "steps",
      title: "Como implantamos ou assumimos o seu Google Workspace",
      steps: [
        { title: "Avaliação", desc: "Usuários, planos, domínios e configurações atuais." },
        { title: "Plano", desc: "Estrutura de contas e grupos, políticas e, se for o caso, migração." },
        { title: "Implantação", desc: "Configuração do console e migração com o menor impacto possível." },
        { title: "Gestão contínua", desc: "Acompanhamento de usuários, segurança e licenças." },
      ],
    },
    {
      type: "links",
      title: "Soluções que completam o Google Workspace",
      items: [
        { icon: "database", title: "Backup de Google Workspace", desc: "Cópia independente de Gmail, Google Drive e drives compartilhados.", href: "/servicos/backup-m365-google-workspace/" },
        { icon: "refresh", title: "Migração para Nuvem", desc: "Servidores e arquivos locais levados para a nuvem com planejamento.", href: "/servicos/migracao-nuvem/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Google Workspace com a Pulnet.",
      items: [
        { q: "Posso transferir minhas licenças atuais para a Pulnet?", a: "Sim. A assinatura pode ser transferida para a Pulnet sem perda de dados e sem interromper o uso, respeitando as regras do contrato vigente." },
        { q: "Qual plano é o ideal para a minha empresa?", a: "Depende do perfil de cada usuário: armazenamento, gravação de reuniões, recursos de segurança e retenção. Recomendamos o plano adequado e é possível combinar planos diferentes dentro da mesma empresa, conforme as regras do Google." },
        { q: "Vocês migram e-mails de outro provedor?", a: "Sim. Migramos e-mails, contatos e calendários de outros provedores, com planejamento para que nenhuma mensagem se perca na troca." },
        { q: "O Google faz backup dos meus dados?", a: "O Google mantém a plataforma disponível, mas itens apagados ficam recuperáveis por tempo limitado. Para cópia independente e de longo prazo, oferecemos o backup de Google Workspace." },
      ],
    },
  ],
  cta: {
    title: "Seu Google Workspace organizado, seguro e no plano certo.",
    text: "Fale com um especialista Pulnet e revise o seu ambiente e as suas licenças.",
  },
};

export default content;
