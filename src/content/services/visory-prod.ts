import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "visory-prod",
  seo: {
    title: "Pulnet Visory Prod: indicadores de produtividade | Pulnet Tecnologia",
    description:
      "Indicadores de produtividade das equipes para apoiar a gestão, com transparência para os colaboradores, termo de ciência e conformidade com a LGPD.",
  },
  hero: {
    subtitle: "Clareza para a gestão, transparência para os colaboradores.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Para quem é",
      title: "Quando a gestão precisa de dados sobre a rotina",
      items: [
        { icon: "building", title: "Equipes híbridas e remotas", desc: "Acompanhar a rotina de quem trabalha fora do escritório sem depender de impressões." },
        { icon: "chart", title: "Gestores que decidem com dados", desc: "Distribuir demandas, identificar sobrecarga e planejar contratações com base em indicadores." },
        { icon: "trending", title: "Empresas em crescimento", desc: "Entender a evolução das equipes e o uso das ferramentas de trabalho." },
      ],
    },
    {
      type: "cards",
      eyebrow: "O que mostra",
      title: "Indicadores para apoiar decisões",
      items: [
        { icon: "clock", title: "Rotina de trabalho", desc: "Períodos de atividade e uso das ferramentas ao longo da jornada." },
        { icon: "layers", title: "Uso de aplicativos e sites", desc: "Quais ferramentas de trabalho são mais usadas por equipe." },
        { icon: "users", title: "Visão por equipe", desc: "Indicadores consolidados para comparar a evolução das áreas." },
        { icon: "document", title: "Relatórios periódicos", desc: "Resumo para a gestão acompanhar tendências, não apenas números isolados." },
      ],
    },
    {
      type: "split",
      title: "Transparência e LGPD desde a implantação.",
      paragraphs: [
        "O monitoramento só é implantado com termo de ciência assinado pelos colaboradores, que sabem o que é acompanhado, com que finalidade e quem tem acesso às informações.",
        "A configuração segue os princípios da LGPD: coleta limitada ao necessário para a finalidade definida, acesso restrito aos gestores autorizados e prazo de guarda estabelecido.",
      ],
      panelTitle: "Como garantimos a conformidade:",
      panelItems: [
        { title: "Termo de ciência", desc: "Colaboradores informados antes do início do monitoramento." },
        { title: "Finalidade definida", desc: "Dados usados apenas para os objetivos combinados com a empresa." },
        { title: "Acesso restrito", desc: "Somente gestores autorizados veem os indicadores." },
        { title: "Política de guarda", desc: "Prazo de retenção dos dados definido na implantação." },
      ],
    },
    {
      type: "steps",
      title: "Como é implantado",
      steps: [
        { title: "Definição de objetivos", desc: "O que a gestão quer acompanhar e por quê." },
        { title: "Comunicação e termo", desc: "Apresentação aos colaboradores e coleta do termo de ciência." },
        { title: "Instalação e configuração", desc: "Agente instalado e indicadores configurados por equipe." },
        { title: "Acompanhamento", desc: "Relatórios e ajustes conforme o uso pela gestão." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Pulnet Visory Prod.",
      items: [
        { q: "Os colaboradores sabem que estão sendo monitorados?", a: "Sim. A implantação começa com a comunicação aos colaboradores e a assinatura do termo de ciência. A transparência é parte da solução." },
        { q: "O Visory Prod está de acordo com a LGPD?", a: "A solução é implantada seguindo os princípios da LGPD, com finalidade definida, coleta limitada ao necessário, acesso restrito e prazo de guarda. Recomendamos que a empresa alinhe a política interna com o seu jurídico." },
        { q: "Quem tem acesso aos indicadores?", a: "Apenas os gestores autorizados pela empresa, conforme definido na implantação." },
      ],
    },
  ],
  cta: {
    title: "Decisões de gestão com base em dados, com transparência.",
    text: "Fale com um especialista Pulnet e veja como o Visory Prod funciona na prática.",
  },
};

export default content;
