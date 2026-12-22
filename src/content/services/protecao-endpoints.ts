import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "protecao-endpoints",
  seo: {
    title: "Proteção de Endpoints: Antivírus, EDR e XDR | Pulnet Tecnologia",
    description:
      "Antivírus, EDR e XDR implantados e gerenciados em estações e servidores, com políticas, alertas e atualizações. Bitdefender, Kaspersky e Acronis.",
  },
  hero: {
    subtitle: "Proteção gerenciada para estações e servidores, além do antivírus tradicional.",
    ctaText: "Solicitar avaliação de segurança",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Não basta instalar um antivírus",
      title: "Onde a maioria dos ataques começa",
      intro: "Grande parte dos ataques bem-sucedidos não usa técnicas complexas: explora falhas simples do dia a dia.",
      items: [
        { icon: "key", title: "Senhas Fracas", desc: "Senhas fáceis ou repetidas abrem as portas da rede corporativa para invasores." },
        { icon: "refresh", title: "Equipamentos Desatualizados", desc: "Sistemas e programas sem atualização têm brechas públicas prontas para serem exploradas." },
        { icon: "mail", title: "Phishing (e-mails falsos)", desc: "Mensagens que enganam a equipe para roubar senhas ou instalar programas maliciosos." },
        { icon: "laptop", title: "Dispositivos sem Gestão", desc: "Pen-drives infectados, notebooks pessoais na rede e falta de padrão nas regras de acesso." },
      ],
    },
    {
      type: "comparison",
      eyebrow: "Entenda a diferença",
      title: "Antivírus, EDR e XDR",
      intro: "As três camadas não são concorrentes: cada uma amplia a anterior.",
      columns: [
        {
          title: "Antivírus",
          subtitle: "Proteção tradicional",
          items: [
            "Compara arquivos com assinaturas de ameaças conhecidas",
            "Bloqueia vírus e malwares já catalogados",
            "Tem dificuldade com ataques novos ou sem arquivo",
          ],
        },
        {
          title: "EDR",
          subtitle: "Detecção e resposta no endpoint",
          highlight: true,
          items: [
            "Analisa o comportamento do computador ou servidor",
            "Detecta ações suspeitas, como criptografia em massa típica de ransomware",
            "Permite isolar a máquina e investigar o que aconteceu",
          ],
        },
        {
          title: "XDR",
          subtitle: "Detecção e resposta estendida",
          items: [
            "Correlaciona eventos de endpoints, e-mail, rede e nuvem",
            "Mostra o caminho completo de um ataque",
            "Agiliza a resposta a incidentes em ambientes maiores",
          ],
        },
      ],
    },
    {
      type: "cards",
      eyebrow: "Proteção em camadas",
      title: "Como protegemos os seus equipamentos",
      intro: "A segurança da informação não depende de uma única ferramenta. Combinamos camadas para reduzir o risco de que uma falha isolada comprometa o ambiente (estratégia conhecida como defesa em profundidade).",
      items: [
        { icon: "lock", title: "Proteção de Endpoints", desc: "Notebooks, desktops e servidores protegidos contra ransomware, malware e ataques de dia zero (que exploram falhas ainda sem correção), com Bitdefender, Kaspersky, Acronis e Microsoft Defender." },
        { icon: "filter", title: "Filtragem de Internet", desc: "Bloqueio de sites maliciosos e de phishing antes do acesso, com Bitdefender, Acronis e pfBlockerNG no firewall pfSense." },
        { icon: "users", title: "Identidades e Dispositivos", desc: "MFA, acesso condicional e gestão de dispositivos com Intune ficam na solução Segurança para Microsoft 365.", href: "/servicos/seguranca-microsoft-365/" },
      ],
    },
    {
      type: "included",
      items: [
        "Implantação do agente em estações e servidores",
        "Configuração de políticas de proteção por grupo de equipamentos",
        "Acompanhamento de alertas e incidentes na console",
        "Controle de atualizações do agente e das definições",
        "Bloqueio de dispositivos USB e aplicativos não autorizados, quando contratado",
        "Relatórios periódicos de proteção",
        "Apoio na resposta a incidentes",
        "Renovação das licenças",
      ],
    },
    {
      type: "steps",
      title: "Como implantamos a proteção",
      steps: [
        { title: "Avaliação", desc: "Levantamos equipamentos, proteção atual e riscos do ambiente." },
        { title: "Escolha da solução", desc: "Indicamos a plataforma e o plano adequados ao nível de proteção necessário." },
        { title: "Implantação", desc: "Removemos a solução anterior, instalamos o agente e aplicamos as políticas." },
        { title: "Gestão contínua", desc: "Acompanhamos alertas, atualizações e relatórios." },
      ],
    },
    {
      type: "logos",
      title: "Tecnologias que operamos",
      items: [
        { name: "Bitdefender", logo: "/imgs_logos/bitdefender-antivirus-logo.png" },
        { name: "Kaspersky", logo: "/imgs_logos/Kaspersky_Lab-Logo.png" },
        { name: "Acronis", logo: "/imgs_logos/acronis_cloud.png" },
        { name: "Microsoft Defender", logo: "/imgs_logos/microsoft-defender.webp" },
      ],
    },
    {
      type: "links",
      title: "Precisa apenas das licenças?",
      items: [
        { icon: "key", title: "Licenças de Antivírus e EDR", desc: "Bitdefender GravityZone e Kaspersky para estações e servidores, com renovações acompanhadas.", href: "/servicos/licencas-antivirus/" },
        { icon: "key", title: "Licenças Acronis", desc: "Acronis Cyber Protect Cloud com cobrança conforme o consumo.", href: "/servicos/licencas-acronis/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas frequentes sobre a proteção de endpoints.",
      items: [
        { q: "Qual a diferença entre antivírus, EDR e XDR?", a: "O antivírus bloqueia ameaças conhecidas por assinatura. O EDR analisa o comportamento do equipamento para detectar e responder a ataques novos, como ransomware. O XDR amplia essa análise, correlacionando eventos de endpoints, e-mail, rede e nuvem." },
        { q: "O que é ransomware e como afeta as empresas?", a: "É um programa malicioso que criptografa os arquivos do computador ou servidor e exige um resgate para liberá-los. A operação pode parar por dias. Proteção de endpoints e backup fora do ambiente local são as principais defesas." },
        { q: "Como um malware entra na máquina?", a: "Geralmente por erro humano: um clique em link falso, um anexo disfarçado ou um site não seguro. Filtragem de internet e proteção de endpoint reduzem bastante esse risco." },
        { q: "Por que o antivírus gratuito não é suficiente?", a: "Antivírus gratuitos dependem de assinaturas de ameaças já conhecidas e não têm gestão centralizada. As soluções corporativas analisam comportamento, bloqueiam ataques inéditos e permitem acompanhar todos os equipamentos em uma única console." },
      ],
    },
  ],
  cta: {
    title: "Proteja os equipamentos da sua empresa com gestão de verdade.",
    text: "Descubra como fortalecer a segurança da sua infraestrutura com uma proteção de endpoints gerenciada.",
    buttonText: "Solicitar avaliação",
  },
};

export default content;
