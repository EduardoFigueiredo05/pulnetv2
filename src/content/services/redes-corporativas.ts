import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "redes-corporativas",
  seo: {
    title: "Redes Corporativas: projeto, implantação e gestão | Pulnet Tecnologia",
    description:
      "Firewall, switches gerenciáveis, VLAN, Wi-Fi e VPN entre filiais com Fortinet, TP-Link Omada, Intelbras e Ubiquiti UniFi, com monitoramento contínuo.",
  },
  hero: {
    subtitle: "Conectividade estável, segura e sob controle.",
    description:
      "Uma rede mal projetada é a causa mais comum, e mais evitável, de lentidão, quedas de conexão e brechas de segurança. A Pulnet projeta, implanta e gerencia a rede da sua empresa: firewall, switches gerenciáveis, segmentação por VLAN, Wi-Fi e interligação de filiais por VPN, com monitoramento contínuo.",
    ctaText: "Diagnosticar minha rede",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Por que gerenciar sua rede com a Pulnet",
      title: "4 vantagens da nossa rede gerenciada",
      items: [
        { icon: "trending", title: "Desempenho e Estabilidade", desc: "Rede dimensionada para o número real de usuários e dispositivos, reduzindo quedas, lentidão e gargalos nos horários de pico." },
        { icon: "shield", title: "Segurança em Camadas", desc: "Firewall, VLANs segmentadas e VPN configurados para proteger a rede contra acessos indevidos e ameaças externas." },
        { icon: "eye", title: "Visibilidade", desc: "Relatórios de uso, dispositivos conectados e disponibilidade: a rede deixa de ser uma caixa-preta." },
        { icon: "headset", title: "Suporte Especializado", desc: "Equipe especializada nas principais tecnologias de rede, atuando para resolver incidentes antes que afetem a operação." },
      ],
    },
    {
      type: "steps",
      title: "Como funciona nossa implantação de rede",
      intro: "Do diagnóstico ao monitoramento contínuo, em quatro etapas.",
      steps: [
        { title: "Levantamento e Diagnóstico", desc: "Mapeamos o ambiente atual, pontos de falha, cobertura de sinal e a necessidade real de banda." },
        { title: "Projeto e Dimensionamento", desc: "Definimos equipamentos, segmentação por VLAN e a interligação de filiais por VPN, conforme o porte e a criticidade do ambiente." },
        { title: "Implantação e Configuração", desc: "Instalação física, configuração de VLANs, QoS, regras de firewall e testes antes de entrar em produção." },
        { title: "Monitoramento Contínuo", desc: "Alertas automáticos 24/7 e ajustes da equipe para manter a rede saudável conforme a empresa cresce." },
      ],
    },
    {
      type: "split",
      title: "Sua rede acompanhada de forma contínua.",
      paragraphs: [
        "Implantar uma boa rede é só metade do trabalho. Links, firewall, switches e access points ficam conectados à plataforma de monitoramento da Pulnet, que gera alertas automáticos 24/7 em caso de queda, falha de hardware ou uso anormal.",
        "A equipe atua sobre os alertas em horário comercial, de segunda a sexta, das 8h às 18h. Fora desse horário, o atendimento é sob demanda, com agendamento e aprovação prévia do valor.",
      ],
      callout: {
        icon: "chart",
        title: "Monitoramento de Infraestrutura",
        text: "Veja como funcionam os alertas, os painéis de desempenho e os relatórios periódicos.",
        href: "/servicos/monitoramento-infraestrutura/",
        linkText: "Ver Monitoramento de Infraestrutura",
      },
      panelTitle: "O que está incluso no projeto:",
      panelItems: [
        { title: "Firewall e segurança de borda", desc: "Regras, filtro de conteúdo e VPN." },
        { title: "Switches gerenciáveis", desc: "Segmentação por VLAN entre setores, visitantes e equipamentos." },
        { title: "Wi-Fi corporativo", desc: "Cobertura dimensionada com access points gerenciados." },
        { title: "Interligação de filiais", desc: "VPN entre unidades com acesso aos mesmos sistemas." },
      ],
    },
    {
      type: "banner",
      title: "Prefere não comprar os equipamentos?",
      text: "Firewall, switches gerenciáveis e Wi-Fi corporativo com mensalidade fixa, incluindo implantação, gestão e suporte.",
      cta: { text: "Conhecer o HaaS", href: "/servicos/haas/" },
    },
    {
      type: "logos",
      title: "Tecnologias que projetamos e gerenciamos",
      items: [
        { name: "Fortinet", logo: "/imgs_logos/logo-fortinet.png" },
        { name: "TP-Link Omada", logo: "/imgs_logos/tplink-logo.webp" },
        { name: "Ubiquiti UniFi", logo: "/imgs_logos/ubiquiti-logo.png" },
        { name: "Intelbras" },
        { name: "pfSense", logo: "/imgs_logos/pfsense-logo.png" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre a gestão da sua rede corporativa.",
      items: [
        { q: "Preciso trocar todos os equipamentos para contratar a gestão?", a: "Não necessariamente. Avaliamos o ambiente atual e, sempre que possível, aproveitamos os equipamentos existentes. Só recomendamos a substituição quando o hardware compromete a segurança ou o desempenho." },
        { q: "Como funciona o monitoramento?", a: "Os equipamentos ficam conectados à plataforma de monitoramento, que acompanha disponibilidade, uso de banda e comportamento anormal, com alertas automáticos 24/7. A equipe atua em horário comercial; fora dele, sob demanda, com agendamento e aprovação prévia do valor." },
        { q: "Quais marcas vocês trabalham?", a: "Fortinet, TP-Link Omada, Intelbras, Ubiquiti UniFi e pfSense. Escolhemos a tecnologia adequada para cada projeto." },
        { q: "Posso ter os equipamentos sem comprar?", a: "Sim. No modelo HaaS (Hardware como Serviço), firewall, switches e Wi-Fi corporativo ficam com mensalidade fixa, com implantação, gestão e suporte inclusos." },
        { q: "Vocês interligam filiais?", a: "Sim. Configuramos VPN entre as unidades para que todas acessem os mesmos sistemas com segurança." },
      ],
    },
  ],
  cta: {
    title: "Sua rede não precisa ser motivo de dor de cabeça.",
    text: "Fale com um especialista Pulnet e receba uma avaliação da sua infraestrutura de rede.",
    buttonText: "Solicitar avaliação",
  },
};

export default content;
