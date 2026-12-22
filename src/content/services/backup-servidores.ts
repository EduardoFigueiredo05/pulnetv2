import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "backup-servidores",
  seo: {
    title: "Backup de Servidores e Máquinas Virtuais | Pulnet Tecnologia",
    description:
      "Backup de servidores físicos e VMs (VMware, Hyper-V e outros) com imagem completa, bancos de dados, várias execuções por dia e cópia em nuvem.",
  },
  hero: {
    subtitle: "Seus dados protegidos fora da empresa, prontos para recuperação.",
    ctaText: "Proteger meus dados",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "O valor do backup em nuvem",
      title: "Por que fazer o backup em nuvem?",
      items: [
        { icon: "refresh", title: "Continuidade do Negócio", desc: "Recupere sistemas e arquivos após um incidente, sem paralisar a operação por dias." },
        { icon: "shield", title: "Proteção Contra Ransomware", desc: "Cópias isoladas do ambiente local, fora do alcance de um ataque que sequestre os dados da rede." },
        { icon: "server", title: "Sem Investimento em Hardware", desc: "Menos custo e manutenção com servidores de backup, HDs externos e fitas dentro da empresa." },
        { icon: "layers", title: "Versionamento e Retenção", desc: "Várias versões de cada arquivo, protegendo contra exclusões e alterações acidentais." },
        { icon: "trending", title: "Escalabilidade Sob Demanda", desc: "A capacidade de backup acompanha o crescimento da empresa, sem comprar novos equipamentos." },
        { icon: "document", title: "Conformidade", desc: "Retenção e criptografia que apoiam a LGPD e as exigências de auditorias e certificações, como a ISO 9001." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Um autodiagnóstico rápido",
      title: "Como sua empresa lida com backup hoje?",
      intro: "Estes são os erros mais comuns que encontramos ao avaliar o ambiente de novos clientes. Reconhece algum deles?",
      items: [
        { icon: "building", title: "Backup no Mesmo Local do Servidor", desc: "Se o servidor for atingido por incêndio, roubo ou ransomware, o backup guardado ao lado vai junto." },
        { icon: "search", title: "Ninguém Testa a Restauração", desc: "O backup existe, mas ninguém sabe se funciona até o dia em que é preciso usar." },
        { icon: "users", title: "Depende de Alguém Lembrar", desc: "Rotina manual, sujeita a esquecimentos, feriados e falhas humanas." },
        { icon: "eye", title: "Sem Monitoramento", desc: "Falhas silenciosas só são percebidas quando já é tarde para corrigir." },
        { icon: "document", title: "Cópia Única, Sem Versionamento", desc: "Um arquivo corrompido ou apagado sobrescreve a única cópia existente." },
        { icon: "lock", title: "Armazenamento Sem Criptografia", desc: "Dados sensíveis expostos se o dispositivo de backup for perdido ou acessado indevidamente." },
      ],
    },
    {
      type: "banner",
      title: "Reconheceu algum desses pontos?",
      text: "Avaliamos a sua rotina de backup atual e indicamos o que precisa mudar.",
      cta: { text: "Solicitar diagnóstico do meu backup", href: "/contato/" },
    },
    {
      type: "cards",
      eyebrow: "Servidores físicos e virtuais",
      title: "Como protegemos servidores e máquinas virtuais",
      items: [
        { icon: "server", title: "Imagem Completa do Sistema", desc: "Cópia do sistema operacional, das aplicações e dos dados, permitindo restaurar um servidor inteiro ou apenas um arquivo." },
        { icon: "layers", title: "Backup no Nível do Hipervisor", desc: "Máquinas virtuais VMware, Hyper-V e de outros hipervisores copiadas direto da camada de virtualização." },
        { icon: "refresh", title: "Cópias Incrementais", desc: "Após a primeira cópia completa, apenas o que mudou é copiado, permitindo várias execuções por dia." },
        { icon: "database", title: "Bancos de Dados Consistentes", desc: "Cópia consistente de bancos de dados, como SQL Server. É um serviço de backup: não inclui a administração do banco." },
        { icon: "cloud", title: "Réplica Fora do Ambiente Local", desc: "Os dados ficam armazenados em nuvem, protegidos de incidentes físicos e ataques na rede local." },
        { icon: "check", title: "Testes de Restauração", desc: "Validamos periodicamente que os dados podem ser restaurados, e não só que o backup terminou sem erro." },
      ],
    },
    {
      type: "split",
      title: "A diferença Pulnet",
      paragraphs: [
        "Implantamos e gerenciamos o backup com o Acronis Cyber Protect Cloud, plataforma que reúne backup, recuperação e proteção contra ransomware em uma única console.",
        "A retenção é definida conforme a necessidade do negócio e as exigências de auditorias e certificações. Quando é preciso restaurar, nossa equipe conduz a recuperação junto com você.",
      ],
      callout: {
        icon: "cloud",
        title: "E-mails e arquivos na nuvem",
        text: "Microsoft 365 e Google Workspace também precisam de backup independente.",
        href: "/servicos/backup-m365-google-workspace/",
        linkText: "Ver Backup de M365 e Google Workspace",
      },
      panelTitle: "Por que contratar com a Pulnet:",
      panelItems: [
        { title: "Monitoramento Diário", desc: "Acompanhamos o resultado de cada rotina de backup, não só quando algo dá errado." },
        { title: "Suporte na Recuperação", desc: "Para restaurar um arquivo ou um servidor inteiro, você não estará sozinho." },
        { title: "Infraestrutura Redundante", desc: "Dados replicados em ambiente seguro, com criptografia." },
        { title: "Contrato Transparente", desc: "Preço claro, sem custo escondido por volume de dados recuperados." },
      ],
    },
    {
      type: "links",
      title: "Vá além do backup",
      items: [
        { icon: "bolt", title: "Disaster Recovery", desc: "Servidores de volta ao ar na nuvem do provedor de backup enquanto o ambiente principal é recuperado.", href: "/servicos/disaster-recovery/" },
        { icon: "key", title: "Licenças Acronis", desc: "Acronis Cyber Protect Cloud com cobrança conforme o consumo.", href: "/servicos/licencas-acronis/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o backup de servidores e máquinas virtuais.",
      items: [
        { q: "Quantas vezes por dia o backup é feito?", a: "A frequência é definida conforme a criticidade dos dados. Com cópias incrementais, é possível executar o backup várias vezes ao dia sem sobrecarregar o servidor." },
        { q: "Por quanto tempo as cópias ficam guardadas?", a: "A retenção é definida com a empresa, de acordo com a necessidade do negócio e com as exigências de auditorias e certificações." },
        { q: "Vocês fazem backup de bancos de dados?", a: "Sim, com cópia consistente do banco. O serviço é de backup e restauração; a administração do banco de dados não está incluída." },
        { q: "O backup de VMware continua sendo oferecido?", a: "Sim. Máquinas virtuais VMware, Hyper-V e de outros hipervisores fazem parte desta solução, com backup no nível do hipervisor." },
      ],
    },
  ],
  cta: {
    title: "Não deixe seus dados reféns de uma falha, um roubo ou um ataque.",
    text: "Fale com um especialista Pulnet e receba uma avaliação da sua rotina de backup atual.",
    buttonText: "Solicitar avaliação",
  },
};

export default content;
