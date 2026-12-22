import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "licencas-fortinet",
  seo: {
    title: "Licenças Fortinet: FortiGuard e FortiCare | Pulnet Tecnologia",
    description:
      "Contratação e renovação das licenças do FortiGate: serviços de segurança FortiGuard e suporte FortiCare, com vencimentos acompanhados. Parceiro Fortinet.",
  },
  hero: {
    subtitle: "Seu FortiGate sempre com proteção atualizada e suporte do fabricante.",
    ctaText: "Solicitar cotação",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Quando a licença vence",
      title: "O que o FortiGate perde sem licenças ativas",
      items: [
        { icon: "filter", title: "Filtro web", desc: "Sites maliciosos e categorias bloqueadas deixam de ser atualizados." },
        { icon: "shield", title: "Antivírus e prevenção de intrusão", desc: "As assinaturas de ameaças param de ser atualizadas." },
        { icon: "layers", title: "Controle de aplicações", desc: "Novas aplicações deixam de ser reconhecidas pelas regras." },
        { icon: "headset", title: "Suporte do fabricante", desc: "Sem FortiCare, não há atualizações de firmware nem troca de equipamento em garantia." },
      ],
    },
    {
      type: "included",
      items: [
        "Indicação do pacote de serviços FortiGuard adequado ao ambiente",
        "Contratação e renovação do suporte FortiCare",
        "Licenças para novos equipamentos e renovação dos existentes",
        "Acompanhamento dos vencimentos",
        "Aplicação e verificação das licenças no FortiGate",
        "Integração com o Firewall Gerenciado, quando contratado",
      ],
    },
    {
      type: "split",
      title: "Parceiro Fortinet, da venda à gestão.",
      paragraphs: [
        "Os serviços FortiGuard mantêm o FortiGate atualizado contra novas ameaças, com filtro web, antivírus, prevenção de intrusão e controle de aplicações. O FortiCare garante suporte do fabricante, atualizações de firmware e garantia do equipamento.",
        "A Pulnet indica o pacote adequado ao ambiente, cuida da contratação e acompanha os vencimentos, para o firewall não ficar sem proteção atualizada.",
      ],
      callout: {
        icon: "shield",
        title: "Firewall Gerenciado",
        text: "Além das licenças, configuramos, atualizamos e monitoramos o seu FortiGate.",
        href: "/servicos/firewall-gerenciado/",
        linkText: "Ver Firewall Gerenciado",
      },
      panelTitle: "Por que licenciar com a Pulnet:",
      panelItems: [
        { title: "Pacote adequado", desc: "Sem pagar por serviços que o ambiente não usa." },
        { title: "Sem vencimento esquecido", desc: "Renovações tratadas com antecedência." },
        { title: "Licenças aplicadas", desc: "Verificamos a ativação no equipamento." },
        { title: "Um só parceiro", desc: "Licença, implantação e gestão com a Pulnet." },
      ],
    },
    {
      type: "logos",
      title: "Parceiro Fortinet",
      items: [{ name: "Fortinet", logo: "/imgs_logos/logo-fortinet.png", note: "FortiGate, FortiGuard e FortiCare" }],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre licenças Fortinet.",
      items: [
        { q: "O FortiGate funciona sem licença?", a: "As funções básicas de firewall e VPN continuam funcionando, mas os serviços de segurança atualizados (filtro web, antivírus, prevenção de intrusão e controle de aplicações) e o suporte do fabricante dependem das licenças ativas." },
        { q: "Qual pacote de licenças devo contratar?", a: "Depende dos recursos usados no ambiente e do nível de proteção desejado. Avaliamos a configuração do FortiGate e indicamos o pacote adequado." },
        { q: "Vocês renovam licenças de equipamentos comprados em outro lugar?", a: "Sim. Renovamos as licenças de FortiGates já instalados, após verificar o modelo e o número de série do equipamento." },
      ],
    },
  ],
  cta: {
    title: "Mantenha o seu FortiGate protegido e com suporte.",
    text: "Fale com um especialista Pulnet e receba a cotação das licenças do seu equipamento.",
    buttonText: "Solicitar cotação",
  },
};

export default content;
