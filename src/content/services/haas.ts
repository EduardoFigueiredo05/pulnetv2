import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "haas",
  seo: {
    title: "HaaS: firewall, switches e Wi-Fi como serviço | Pulnet Tecnologia",
    description:
      "Firewall, switches gerenciáveis e Wi-Fi corporativo com mensalidade fixa e baixo investimento inicial. Implantação, gestão e suporte inclusos no contrato.",
  },
  hero: {
    subtitle: "Infraestrutura de rede e segurança sem imobilizar capital.",
    ctaText: "Solicitar cotação",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Equipamentos disponíveis",
      title: "O que você pode ter no modelo HaaS",
      items: [
        { icon: "shield", title: "Firewall", desc: "FortiGate ou pfSense em appliance dedicado, configurado e mantido pela Pulnet." },
        { icon: "network", title: "Switches gerenciáveis", desc: "Segmentação por VLAN e gerenciamento centralizado da rede cabeada." },
        { icon: "wifi", title: "Wi-Fi corporativo", desc: "Access points TP-Link Omada ou Ubiquiti UniFi para cobertura em qualquer metragem." },
      ],
    },
    {
      type: "included",
      items: [
        "Equipamentos de rede e segurança dimensionados para o ambiente",
        "Projeto e implantação",
        "Configuração de firewall, VLANs, Wi-Fi e VPN",
        "Gestão contínua e atualizações de firmware",
        "Monitoramento com alertas automáticos",
        "Suporte técnico em horário comercial",
        "Substituição do equipamento em caso de defeito, conforme contrato",
        "Mensalidade fixa, com prazo definido em contrato",
      ],
    },
    {
      type: "comparison",
      eyebrow: "Comparação",
      title: "Comprar ou contratar como serviço?",
      columns: [
        {
          title: "Compra dos equipamentos",
          items: [
            "Investimento inicial alto, de uma só vez",
            "Implantação e gestão contratadas à parte",
            "Manutenção e substituição por conta da empresa",
            "Equipamento depreciando no patrimônio",
          ],
        },
        {
          title: "HaaS com a Pulnet",
          highlight: true,
          items: [
            "Baixo investimento inicial e mensalidade fixa",
            "Implantação, gestão e suporte inclusos",
            "Substituição do equipamento com defeito, conforme contrato",
            "Capital livre para o negócio",
          ],
        },
      ],
      note: "A melhor opção depende do prazo, do porte do ambiente e da estratégia financeira da empresa. Apresentamos os dois cenários na proposta.",
    },
    {
      type: "cards",
      eyebrow: "Para quem é",
      title: "Quando o HaaS faz mais sentido",
      items: [
        { icon: "building", title: "Novas operações", desc: "Filiais, escritórios e lojas que precisam de rede pronta sem grande investimento inicial." },
        { icon: "refresh", title: "Renovação da infraestrutura", desc: "Equipamentos antigos substituídos sem imobilizar capital." },
        { icon: "money", title: "Custo previsível", desc: "Empresas que preferem uma mensalidade fixa a compras pontuais." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o HaaS (Hardware como Serviço).",
      items: [
        { q: "O HaaS inclui computadores?", a: "Não. O HaaS da Pulnet é voltado a equipamentos de rede e segurança: firewall, switches gerenciáveis e Wi-Fi corporativo." },
        { q: "Qual é o prazo do contrato?", a: "O prazo é definido na proposta, de acordo com os equipamentos e o porte do ambiente." },
        { q: "O que acontece se um equipamento apresentar defeito?", a: "A substituição do equipamento com defeito está prevista no contrato, sem custo de compra para a empresa." },
        { q: "Posso usar os equipamentos que já tenho?", a: "Sim. É possível combinar equipamentos existentes com equipamentos em HaaS, conforme a avaliação técnica." },
        { q: "O monitoramento e o suporte estão incluídos?", a: "Sim. Implantação, gerenciamento, monitoramento com alertas e suporte em horário comercial fazem parte do contrato." },
      ],
    },
  ],
  cta: {
    title: "Renove a sua rede sem imobilizar capital.",
    text: "Fale com um especialista Pulnet e receba uma proposta de HaaS para o seu ambiente.",
    buttonText: "Solicitar cotação",
  },
};

export default content;
