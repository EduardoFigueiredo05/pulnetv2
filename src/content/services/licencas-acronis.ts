import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "licencas-acronis",
  seo: {
    title: "Licenças Acronis Cyber Protect Cloud | Pulnet Tecnologia",
    description:
      "Acronis Cyber Protect Cloud para backup, Disaster Recovery, proteção de endpoints e gerenciamento remoto, com cobrança conforme o consumo.",
  },
  hero: {
    subtitle: "Backup, recuperação e proteção em uma única plataforma, pago conforme o uso.",
    ctaText: "Solicitar cotação",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Módulos",
      title: "O que o Acronis Cyber Protect Cloud oferece",
      items: [
        { icon: "database", title: "Backup", desc: "Servidores, máquinas virtuais, estações, Microsoft 365 e Google Workspace protegidos a partir de uma única console." },
        { icon: "bolt", title: "Disaster Recovery", desc: "Servidores ativados na nuvem em caso de desastre, com acesso via VPN." },
        { icon: "shield", title: "Proteção de Endpoints", desc: "Antimalware, proteção contra ransomware e, conforme o pacote, recursos de EDR." },
        { icon: "laptop", title: "Gerenciamento Remoto", desc: "Inventário, atualizações e acesso remoto aos equipamentos protegidos." },
      ],
    },
    {
      type: "split",
      title: "Cobrança conforme o consumo.",
      paragraphs: [
        "No Acronis Cyber Protect Cloud, a cobrança acompanha o que a empresa usa: quantidade de equipamentos ou contas protegidas e volume de armazenamento em nuvem, de acordo com o modelo escolhido.",
        "A licença pode ser contratada de forma avulsa, para empresas que administram o próprio backup, ou integrada aos serviços de backup gerenciado da Pulnet.",
      ],
      panelTitle: "Por que contratar com a Pulnet:",
      panelItems: [
        { title: "Parceiro Acronis", desc: "Licenciamento e suporte com quem implanta a solução." },
        { title: "Dimensionamento", desc: "Indicação dos módulos e do armazenamento necessários." },
        { title: "Implantação", desc: "Configuração das rotinas e da retenção." },
        { title: "Gestão opcional", desc: "Monitoramento diário e apoio nas restaurações." },
      ],
    },
    {
      type: "links",
      title: "Backup gerenciado pela Pulnet",
      items: [
        { icon: "database", title: "Backup de Servidores e VMs", desc: "Imagem completa, bancos de dados e cópia em nuvem.", href: "/servicos/backup-servidores/" },
        { icon: "cloud", title: "Backup de M365 e Google Workspace", desc: "Cópia independente de e-mails e arquivos na nuvem.", href: "/servicos/backup-m365-google-workspace/" },
        { icon: "bolt", title: "Disaster Recovery", desc: "Servidores de volta ao ar na nuvem do provedor de backup.", href: "/servicos/disaster-recovery/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre as licenças Acronis.",
      items: [
        { q: "Como funciona a cobrança por consumo?", a: "O valor mensal varia conforme os equipamentos ou contas protegidos e o armazenamento em nuvem utilizado, de acordo com o modelo contratado." },
        { q: "Posso contratar só a licença?", a: "Sim. A licença pode ser contratada de forma avulsa, com implantação inicial, ou integrada ao backup gerenciado pela Pulnet." },
        { q: "O Acronis faz backup do Microsoft 365 e do Google Workspace?", a: "Sim. A plataforma protege Exchange Online, OneDrive, SharePoint, Teams, Gmail e Google Drive, além de servidores e estações." },
      ],
    },
  ],
  cta: {
    title: "Uma plataforma para backup, recuperação e proteção.",
    text: "Fale com um especialista Pulnet e dimensione o Acronis Cyber Protect Cloud para o seu ambiente.",
    buttonText: "Solicitar cotação",
  },
};

export default content;
