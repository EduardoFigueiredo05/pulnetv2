import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "migracao-nuvem",
  seo: {
    title: "Migração para Nuvem | Pulnet Tecnologia",
    description:
      "Migração do ambiente local para a nuvem com levantamento, plano de ação, testes e validação, agendada para o menor tempo de parada possível.",
  },
  hero: {
    subtitle: "Do servidor local para a nuvem, com planejamento e testes.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Riscos de uma migração improvisada",
      title: "O que um bom planejamento evita",
      items: [
        { icon: "alert", title: "Sistema que não funciona depois", desc: "Dependências esquecidas, licenças e configurações que só aparecem após a virada." },
        { icon: "clock", title: "Parada longa", desc: "Migração feita em horário de trabalho ou sem janela definida." },
        { icon: "database", title: "Perda de dados", desc: "Arquivos e bancos copiados sem validação." },
      ],
    },
    {
      type: "steps",
      title: "Etapas da migração",
      steps: [
        { title: "Levantamento", desc: "Servidores, sistemas, dependências, volume de dados e usuários." },
        { title: "Plano de ação", desc: "Ordem de migração, janelas, responsáveis e plano de retorno." },
        { title: "Testes", desc: "Ambiente montado e validado antes da virada definitiva." },
        { title: "Migração agendada", desc: "Execução em horário que não prejudica a operação." },
        { title: "Validação", desc: "Conferência com a equipe e acompanhamento após a virada." },
      ],
    },
    {
      type: "cards",
      eyebrow: "O que migramos",
      title: "Tipos de ambiente",
      items: [
        { icon: "server", title: "Servidores de arquivos", desc: "Pastas, permissões e compartilhamentos." },
        { icon: "users", title: "Active Directory", desc: "Usuários, grupos e políticas do domínio." },
        { icon: "layers", title: "Sistemas e ERPs", desc: "Aplicações e bancos de dados, com validação junto ao fornecedor do sistema." },
        { icon: "mail", title: "E-mail e colaboração", desc: "Migração para Microsoft 365 ou Google Workspace." },
      ],
    },
    {
      type: "included",
      items: [
        "Levantamento do ambiente atual",
        "Plano de migração documentado, com plano de retorno",
        "Preparação do ambiente de destino",
        "Testes antes da virada definitiva",
        "Migração em janela agendada com a empresa",
        "Validação com os usuários-chave",
        "Acompanhamento nos primeiros dias após a migração",
      ],
    },
    {
      type: "links",
      title: "Para onde migrar",
      items: [
        { icon: "cloud", title: "Servidores em Nuvem (Pulnet Cloud)", desc: "Servidores na nuvem com firewall dedicado e VPN com a rede local.", href: "/servicos/servidores-em-nuvem/" },
        { icon: "users", title: "Microsoft 365", desc: "E-mail, arquivos e colaboração com licenciamento CSP.", href: "/servicos/microsoft-365/" },
        { icon: "users", title: "Google Workspace", desc: "Licenças, console e migração de outros provedores de e-mail.", href: "/servicos/google-workspace/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre a migração para a nuvem.",
      items: [
        { q: "Vou ficar sem sistema durante a migração?", a: "A migração é agendada em horário que não prejudica a operação, como à noite ou no fim de semana, com o menor tempo de parada possível. O tempo exato depende do volume de dados e dos sistemas envolvidos." },
        { q: "E se algo der errado?", a: "Todo plano tem um procedimento de retorno ao ambiente original, definido antes da migração." },
        { q: "A migração fora do horário comercial tem custo adicional?", a: "As condições da janela de migração são definidas e aprovadas na proposta, antes do início do projeto." },
      ],
    },
  ],
  cta: {
    title: "Migre para a nuvem com segurança e planejamento.",
    text: "Fale com um especialista Pulnet e receba um plano de migração para o seu ambiente.",
  },
};

export default content;
