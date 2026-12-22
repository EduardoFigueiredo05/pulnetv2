import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "seguranca-microsoft-365",
  seo: {
    title: "Segurança para Microsoft 365 | Pulnet Tecnologia",
    description:
      "MFA, acesso condicional, proteção contra phishing, controle de compartilhamento e gestão de dispositivos com Intune, aplicados no Microsoft 365.",
  },
  hero: {
    subtitle: "Menos risco de invasão de contas e de vazamento de dados.",
    ctaText: "Solicitar avaliação do ambiente",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Riscos comuns no Microsoft 365",
      title: "O que deixa um ambiente 365 vulnerável",
      items: [
        { icon: "key", title: "Login só com senha", desc: "Uma senha vazada ou descoberta basta para alguém entrar no e-mail e nos arquivos da empresa." },
        { icon: "mail", title: "Phishing", desc: "E-mails falsos que imitam a Microsoft, bancos ou fornecedores para roubar credenciais." },
        { icon: "link", title: "Compartilhamento sem controle", desc: "Arquivos com links públicos ou compartilhados com pessoas de fora sem necessidade." },
        { icon: "laptop", title: "Dispositivos sem gestão", desc: "Dados corporativos em computadores e celulares sem senha, criptografia ou controle." },
        { icon: "users", title: "Permissões acumuladas", desc: "Contas de ex-colaboradores e administradores em excesso." },
        { icon: "document", title: "Vazamento de dados", desc: "Informações sensíveis enviadas por engano ou de forma intencional." },
      ],
    },
    {
      type: "included",
      items: [
        "Autenticação multifator (MFA) para todos os usuários",
        "Acesso condicional por local, dispositivo e nível de risco",
        "Proteção contra phishing, links e anexos maliciosos no e-mail",
        "Controle de compartilhamento externo no SharePoint, OneDrive e Teams",
        "Gestão de dispositivos e aplicativos com Microsoft Intune",
        "Prevenção contra perda de dados (DLP) e políticas de retenção",
        "Revisão de contas administrativas e permissões",
        "Acompanhamento de alertas e da pontuação de segurança do ambiente",
      ],
    },
    {
      type: "split",
      title: "Boas práticas aplicadas e acompanhadas, não apenas ativadas.",
      paragraphs: [
        "A Microsoft oferece muitos recursos de segurança, mas boa parte vem desativada ou configurada no padrão. A Pulnet avalia o ambiente, define as políticas com a empresa e aplica as mudanças de forma planejada, para proteger sem travar o trabalho dos usuários.",
        "Depois da implantação, acompanhamos alertas, novos usuários e dispositivos, e ajustamos as políticas conforme a empresa muda.",
      ],
      callout: {
        icon: "key",
        title: "Licenciamento necessário",
        text: "MFA está disponível em todos os planos. Acesso condicional e Intune exigem planos que incluam Microsoft Entra ID P1 e Microsoft Intune, como o Microsoft 365 Business Premium. Indicamos o plano adequado a cada perfil de usuário.",
        href: "/servicos/microsoft-365/",
        linkText: "Ver Microsoft 365",
      },
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Contas protegidas", desc: "Uma senha vazada deixa de ser suficiente para invadir uma conta." },
        { title: "Dados sob controle", desc: "Compartilhamento e retenção definidos por política." },
        { title: "Dispositivos padronizados", desc: "Computadores e celulares em conformidade com as regras da empresa." },
        { title: "Visibilidade", desc: "Alertas e relatórios sobre o que acontece no ambiente." },
      ],
    },
    {
      type: "steps",
      title: "Como aplicamos a segurança no seu 365",
      steps: [
        { title: "Avaliação", desc: "Revisamos configurações, contas, licenças e riscos do ambiente atual." },
        { title: "Plano de políticas", desc: "Definimos com a empresa as regras de acesso, compartilhamento e dispositivos." },
        { title: "Implantação gradual", desc: "Aplicamos as políticas por etapas, com comunicação aos usuários." },
        { title: "Acompanhamento", desc: "Monitoramos alertas e ajustamos as políticas continuamente." },
      ],
    },
    {
      type: "logos",
      title: "Tecnologias Microsoft que configuramos",
      items: [
        { name: "Microsoft Entra ID", logo: "/imgs_logos/microsoft-Entra-transparent-logo.webp" },
        { name: "Microsoft Intune", logo: "/imgs_logos/MicrosoftIntune.webp" },
        { name: "Microsoft Defender", logo: "/imgs_logos/microsoft-defender.webp" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre a Segurança para Microsoft 365.",
      items: [
        { q: "A Microsoft já não protege o meu ambiente?", a: "A Microsoft protege a infraestrutura da plataforma. A configuração de acessos, políticas e dispositivos é responsabilidade de cada empresa, e é aí que a maioria das invasões acontece." },
        { q: "O MFA vai dificultar o dia a dia dos usuários?", a: "Com o acesso condicional, é possível exigir a confirmação apenas em situações de maior risco, como um acesso fora da empresa ou de um dispositivo desconhecido. A implantação é feita por etapas, com orientação aos usuários." },
        { q: "Preciso trocar meu plano do Microsoft 365?", a: "Depende dos recursos desejados. O MFA está em todos os planos; acesso condicional, Intune e proteção avançada contra phishing exigem planos específicos. Avaliamos o que faz sentido para cada perfil de usuário." },
        { q: "Isso substitui o backup do Microsoft 365?", a: "Não. A segurança reduz o risco de invasão e vazamento; o backup garante a recuperação dos dados em caso de exclusão, ransomware ou perda de acesso. As duas soluções se complementam." },
      ],
    },
  ],
  cta: {
    title: "Seu Microsoft 365 com as proteções certas ativadas.",
    text: "Fale com um especialista Pulnet e receba uma avaliação das configurações de segurança do seu ambiente.",
    buttonText: "Solicitar avaliação",
  },
};

export default content;
