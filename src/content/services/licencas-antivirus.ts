import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "licencas-antivirus",
  seo: {
    title: "Licenças Bitdefender GravityZone e Kaspersky | Pulnet Tecnologia",
    description:
      "Licenças Bitdefender GravityZone e Kaspersky para estações e servidores, no plano adequado, com renovações acompanhadas e gestão opcional da console.",
  },
  hero: {
    subtitle: "O plano de proteção adequado para estações e servidores.",
    ctaText: "Solicitar cotação",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Fabricantes",
      title: "Licenças que fornecemos",
      items: [
        { icon: "shield", title: "Bitdefender GravityZone", desc: "Planos para empresas com antivírus, proteção contra ransomware, controle de aplicações e dispositivos e, nos planos superiores, EDR e XDR." },
        { icon: "shield", title: "Kaspersky", desc: "Planos para estações e servidores com proteção em camadas, gerenciamento centralizado e opções com EDR." },
      ],
    },
    {
      type: "included",
      items: [
        "Indicação do plano adequado ao nível de proteção necessário",
        "Licenças por estação e por servidor",
        "Controle de vencimentos e renovações",
        "Implantação do agente e configuração inicial da console",
        "Remoção da solução anterior, quando necessário",
        "Gestão contínua da console, quando contratada",
      ],
    },
    {
      type: "comparison",
      eyebrow: "Escolha o modelo",
      title: "Somente licença ou licença com gestão?",
      columns: [
        {
          title: "Licença",
          subtitle: "Para empresas com equipe própria para administrar a console",
          items: [
            "Fornecimento e renovação das licenças",
            "Implantação e configuração inicial",
            "Orientação na escolha do plano",
          ],
        },
        {
          title: "Licença com gestão Pulnet",
          subtitle: "Proteção de Endpoints gerenciada",
          highlight: true,
          items: [
            "Tudo do modelo de licença",
            "Políticas e alertas acompanhados pela Pulnet",
            "Atualizações e relatórios de proteção",
            "Apoio na resposta a incidentes",
          ],
        },
      ],
    },
    {
      type: "links",
      title: "Quer a proteção gerenciada?",
      items: [
        { icon: "lock", title: "Proteção de Endpoints (Antivírus, EDR e XDR)", desc: "Implantação, políticas, alertas e atualizações acompanhados pela Pulnet.", href: "/servicos/protecao-endpoints/" },
      ],
    },
    {
      type: "logos",
      title: "Fabricantes parceiros",
      items: [
        { name: "Bitdefender", logo: "/imgs_logos/bitdefender-antivirus-logo.png" },
        { name: "Kaspersky", logo: "/imgs_logos/Kaspersky_Lab-Logo.png" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre licenças de antivírus e EDR.",
      items: [
        { q: "Qual a diferença entre os planos?", a: "Os planos de entrada cobrem antivírus e proteção básica. Os intermediários incluem recursos como controle de dispositivos e proteção contra ransomware avançada. Os superiores incluem EDR e XDR. Indicamos o plano conforme o risco e o porte do ambiente." },
        { q: "A licença é por equipamento?", a: "Sim. Estações e servidores são licenciados por quantidade de equipamentos protegidos, conforme as regras de cada fabricante." },
        { q: "Vocês avisam quando a licença vai vencer?", a: "Sim. Acompanhamos os vencimentos e tratamos a renovação com antecedência, para os equipamentos não ficarem sem proteção." },
      ],
    },
  ],
  cta: {
    title: "Proteção original, no plano certo, sem vencimento esquecido.",
    text: "Fale com um especialista Pulnet e receba uma cotação de licenças para o seu ambiente.",
    buttonText: "Solicitar cotação",
  },
};

export default content;
