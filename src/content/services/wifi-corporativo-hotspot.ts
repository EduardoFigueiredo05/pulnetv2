import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "wifi-corporativo-hotspot",
  seo: {
    title: "Wi-Fi Corporativo e Hotspot para visitantes | Pulnet Tecnologia",
    description:
      "Wi-Fi corporativo e para visitantes com autenticação, políticas por perfil e registros de acesso conforme o Marco Civil da Internet e a LGPD.",
  },
  hero: {
    subtitle: "Controle de quem acessa a sua rede, com registros em conformidade.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Wi-Fi aberto é um risco",
      title: "Problemas que o Wi-Fi gerenciado resolve",
      items: [
        { icon: "key", title: "Senha compartilhada", desc: "A mesma senha circula entre colaboradores, ex-colaboradores e visitantes." },
        { icon: "network", title: "Visitante na rede interna", desc: "Quem usa o Wi-Fi de convidados enxerga computadores e servidores da empresa." },
        { icon: "document", title: "Sem registro de acesso", desc: "Não há como saber quem usou a rede, nem atender a uma solicitação legal." },
        { icon: "wifi", title: "Cobertura ruim", desc: "Sinal fraco e quedas em salas, galpões e áreas de atendimento." },
      ],
    },
    {
      type: "included",
      items: [
        "Rede corporativa com autenticação individual",
        "Rede de visitantes separada da rede interna",
        "Portal de acesso (hotspot) com cadastro do visitante",
        "Políticas por perfil: velocidade, horários e sites permitidos",
        "Guarda dos registros de acesso conforme o Marco Civil da Internet",
        "Tratamento dos dados de cadastro de acordo com a LGPD",
        "Uso da infraestrutura existente, sempre que compatível",
        "Monitoramento dos access points",
      ],
    },
    {
      type: "split",
      title: "Visitantes conectados, empresa protegida.",
      paragraphs: [
        "O visitante acessa a internet por um portal de cadastro, em uma rede isolada dos sistemas da empresa. Colaboradores usam a rede corporativa com autenticação individual e regras de acordo com o perfil.",
        "Os registros de acesso são guardados conforme o Marco Civil da Internet, e os dados de cadastro são tratados com finalidade definida e transparência, como exige a LGPD.",
      ],
      callout: {
        icon: "network",
        title: "Aproveitamento da infraestrutura",
        text: "Sempre que os access points e o firewall atuais forem compatíveis, eles são aproveitados no projeto. A compatibilidade é confirmada no levantamento.",
      },
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Controle de acesso", desc: "Cada pessoa identificada, com regras por perfil." },
        { title: "Segurança", desc: "Rede de visitantes isolada dos sistemas internos." },
        { title: "Conformidade", desc: "Registros e dados tratados conforme a legislação." },
        { title: "Boa experiência", desc: "Cobertura dimensionada para o ambiente." },
      ],
    },
    {
      type: "steps",
      title: "Como implantamos",
      steps: [
        { title: "Levantamento", desc: "Cobertura, equipamentos existentes e perfis de acesso." },
        { title: "Projeto", desc: "Redes, políticas, portal de acesso e posicionamento dos access points." },
        { title: "Implantação", desc: "Configuração, testes de cobertura e de autenticação." },
        { title: "Gestão", desc: "Monitoramento, ajustes de política e suporte." },
      ],
    },
    {
      type: "links",
      title: "Soluções relacionadas",
      items: [
        { icon: "network", title: "Redes Corporativas", desc: "Firewall, switches, VLAN e VPN entre filiais.", href: "/servicos/redes-corporativas/" },
        { icon: "money", title: "HaaS (Hardware como Serviço)", desc: "Access points e firewall com mensalidade fixa.", href: "/servicos/haas/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre Wi-Fi corporativo e hotspot.",
      items: [
        { q: "Minha empresa precisa guardar registros do Wi-Fi de visitantes?", a: "Quem oferece acesso à internet a terceiros deve ter como identificar os acessos. O hotspot registra as conexões e as guarda conforme o Marco Civil da Internet, com os dados de cadastro tratados segundo a LGPD." },
        { q: "Preciso trocar meus access points?", a: "Não necessariamente. Se os equipamentos atuais forem compatíveis, eles são aproveitados. A compatibilidade é verificada no levantamento." },
        { q: "O visitante consegue acessar os computadores da empresa?", a: "Não. A rede de visitantes é isolada da rede interna, com acesso apenas à internet." },
      ],
    },
  ],
  cta: {
    title: "Wi-Fi para colaboradores e visitantes, com controle e conformidade.",
    text: "Fale com um especialista Pulnet e avalie a rede sem fio da sua empresa.",
  },
};

export default content;
