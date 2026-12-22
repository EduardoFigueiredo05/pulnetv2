import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "laboratorio-manutencao",
  seo: {
    title: "Laboratório de Manutenção de Computadores | Pulnet Tecnologia",
    description:
      "Laboratório próprio para diagnóstico e reparo de computadores e notebooks, com ordem de serviço por equipamento e contratação integrada ao suporte.",
  },
  hero: {
    subtitle: "Diagnóstico e reparo com rastreabilidade de cada equipamento.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Manutenção sem controle custa caro",
      title: "Problemas que o laboratório resolve",
      items: [
        { icon: "laptop", title: "Equipamento parado", desc: "Notebook ou computador com defeito deixando um colaborador sem trabalhar." },
        { icon: "search", title: "Sem rastreio", desc: "Equipamento enviado para conserto sem registro de quando foi, o que foi feito e quando volta." },
        { icon: "users", title: "Vários fornecedores", desc: "Um para suporte, outro para conserto, outro para peças, sem ninguém responsável pelo todo." },
      ],
    },
    {
      type: "included",
      items: [
        "Diagnóstico de computadores e notebooks",
        "Reparo e substituição de componentes",
        "Ordem de serviço para cada equipamento",
        "Histórico de manutenção por equipamento",
        "Reinstalação e configuração no padrão da empresa",
        "Contratação por dispositivo",
        "Integração ao contrato de suporte da Pulnet",
        "Atualização do inventário após cada manutenção",
      ],
    },
    {
      type: "steps",
      title: "Fluxo da ordem de serviço",
      steps: [
        { title: "Abertura", desc: "O equipamento é registrado em ordem de serviço com o problema relatado." },
        { title: "Diagnóstico", desc: "Avaliação no laboratório e envio do laudo e do orçamento, quando houver troca de peças." },
        { title: "Reparo", desc: "Execução do serviço após a aprovação, com testes de funcionamento." },
        { title: "Entrega", desc: "Equipamento devolvido configurado e ordem de serviço encerrada com o histórico." },
      ],
    },
    {
      type: "split",
      title: "Um único fornecedor do chamado ao conserto.",
      paragraphs: [
        "Quando o helpdesk identifica um defeito de hardware, o equipamento segue direto para o laboratório da Pulnet, sem a empresa precisar procurar outro fornecedor.",
        "Cada etapa fica registrada na ordem de serviço, e o histórico do equipamento alimenta o inventário, ajudando a decidir quando vale consertar e quando vale substituir.",
      ],
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Rastreabilidade", desc: "Cada equipamento acompanhado por ordem de serviço." },
        { title: "Centralização", desc: "Suporte e manutenção com o mesmo parceiro." },
        { title: "Previsibilidade", desc: "Contratação por dispositivo e orçamento aprovado antes do reparo." },
        { title: "Decisão com dados", desc: "Histórico que mostra quando consertar não compensa mais." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Laboratório de Manutenção.",
      items: [
        { q: "Preciso ter contrato de suporte para usar o laboratório?", a: "Não. A manutenção pode ser contratada por dispositivo. Para clientes com contrato de suporte, ela pode ser integrada ao contrato." },
        { q: "As peças estão incluídas?", a: "A troca de peças é orçada à parte, depois do diagnóstico, e só é feita com a sua aprovação." },
        { q: "Como acompanho o andamento do reparo?", a: "Pela ordem de serviço, que registra cada etapa: entrada, diagnóstico, aprovação, reparo e entrega." },
      ],
    },
  ],
  cta: {
    title: "Seus equipamentos consertados com controle e histórico.",
    text: "Fale com um especialista Pulnet e conheça as condições do laboratório para a sua empresa.",
  },
};

export default content;
