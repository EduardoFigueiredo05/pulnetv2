import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "backup-m365-google-workspace",
  seo: {
    title: "Backup de Microsoft 365 e Google Workspace | Pulnet Tecnologia",
    description:
      "Cópia independente de e-mails, OneDrive, SharePoint, Teams, Gmail e Google Drive. Recupere dados apagados, inclusive de colaboradores desligados.",
  },
  hero: {
    subtitle: "Os provedores garantem a plataforma. A proteção dos seus dados é sua — e nós cuidamos dela.",
    ctaText: "Solicitar proteção",
  },
  sections: [
    {
      type: "split",
      title: "Por que fazer backup do Microsoft 365 e do Google Workspace?",
      paragraphs: [
        "Muitas empresas acreditam que a Microsoft e o Google protegem todos os dados dentro das suas plataformas. Na prática, os dois operam sob o modelo de responsabilidade compartilhada: garantem a disponibilidade e a infraestrutura do serviço, mas a proteção do conteúdo (e-mails, arquivos, conversas e contatos) é responsabilidade da empresa.",
        "Sem uma cópia independente, a empresa fica exposta a exclusões acidentais, ransomware, prazos de recuperação limitados e falhas de conformidade.",
      ],
      callout: {
        icon: "shield",
        title: "Responsabilidade compartilhada",
        text: "O provedor cuida da plataforma. A proteção, a retenção e a recuperação dos dados dentro dela são responsabilidade da sua empresa.",
      },
      panelTitle: "O que o backup independente resolve:",
      panelItems: [
        { title: "Exclusão Acidental", desc: "Recupere e-mails, arquivos e pastas apagados por engano, mesmo depois do prazo da lixeira." },
        { title: "Ataques de Ransomware", desc: "Restaure versões limpas dos dados sem pagar resgate." },
        { title: "Saída de Colaboradores", desc: "Preserve caixas de e-mail e arquivos após o desligamento." },
        { title: "Retenção Estendida", desc: "Guarde os dados pelo tempo que a política interna exigir." },
        { title: "Perda de Acesso ao Tenant", desc: "Mantenha acesso aos dados mesmo se perder o acesso à conta da empresa." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Alerta",
      title: "Os riscos de não fazer backup",
      items: [
        { icon: "users", title: "Erro Humano", desc: "Um dado apagado por engano pode se perder de vez se a falta só for notada depois que o prazo de recuperação da plataforma terminar." },
        { icon: "userPlus", title: "Riscos Internos", desc: "Colaboradores insatisfeitos ou desligamentos mal conduzidos podem levar à exclusão intencional de informações." },
        { icon: "alert", title: "Ransomware", desc: "Ataques podem se propagar pela sincronização do OneDrive ou do Google Drive e atingir arquivos compartilhados e lixeiras." },
        { icon: "document", title: "Conformidade", desc: "Políticas internas e exigências legais pedem retenção e histórico restaurável dos dados, locais ou em nuvem." },
        { icon: "clock", title: "Prazo Limitado", desc: "Sem backup, itens apagados ficam disponíveis para recuperação apenas por um período curto, em geral de 14 a 93 dias, conforme o serviço e a configuração." },
        { icon: "layers", title: "Todos os Ovos na Mesma Cesta", desc: "Segurança de dados pressupõe ao menos duas cópias em lugares distintos." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Cobertura",
      title: "Quais dados protegemos",
      intro: "Backup independente e restaurável dos principais serviços das duas plataformas.",
      items: [
        { icon: "mail", title: "Exchange Online e Gmail", desc: "Caixas postais com pastas, anexos, contatos e calendários." },
        { icon: "cloud", title: "OneDrive e Google Drive", desc: "Arquivos e metadados, incluindo permissões de compartilhamento." },
        { icon: "building", title: "SharePoint e drives compartilhados", desc: "Sites, bibliotecas, listas e drives compartilhados do Google." },
        { icon: "users", title: "Microsoft Teams", desc: "Arquivos enviados, conversas de canais e cadernos do OneNote." },
      ],
    },
    {
      type: "steps",
      title: "Como implantamos o backup",
      steps: [
        { title: "Análise inicial", desc: "Levantamento simplificado do ambiente: usuários, volume de dados e serviços em uso." },
        { title: "Política de retenção", desc: "Definição do que será copiado e por quanto tempo." },
        { title: "Ativação", desc: "Conexão segura ao tenant e execução da primeira cópia completa." },
        { title: "Acompanhamento", desc: "Monitoramento das rotinas e apoio em cada restauração." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o backup de Microsoft 365 e Google Workspace.",
      items: [
        { q: "A Microsoft e o Google já não fazem backup?", a: "Eles mantêm a plataforma disponível e têm lixeiras com prazo limitado, mas não oferecem uma cópia independente e de longo prazo do seu conteúdo. Se um dado for apagado ou criptografado e o prazo passar, não há como recuperá-lo sem backup próprio." },
        { q: "Por quanto tempo os dados ficam guardados?", a: "A retenção é definida com a empresa, de acordo com a política interna e com as exigências legais ou de auditoria." },
        { q: "Posso restaurar só um e-mail ou um arquivo?", a: "Sim. A restauração pode ser feita item a item, como um e-mail, uma pasta ou um arquivo, ou de uma caixa postal inteira." },
        { q: "O que acontece com a conta de um colaborador desligado?", a: "Os e-mails e arquivos continuam no backup mesmo depois que a licença do usuário é removida, e podem ser restaurados ou transferidos quando necessário." },
      ],
    },
  ],
  cta: {
    title: "Não espere perder um dado para descobrir que não tinha backup.",
    text: "Fale com um especialista Pulnet e solicite uma análise inicial do seu ambiente Microsoft 365 ou Google Workspace.",
    buttonText: "Solicitar análise inicial",
  },
};

export default content;
