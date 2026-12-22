import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "inventario-gestao-ativos",
  seo: {
    title: "Inventário e Gestão de Ativos de TI | Pulnet Tecnologia",
    description:
      "Inventário atualizado de computadores, servidores, equipamentos de rede e licenças, com avaliação do estado de cada item e topologia da rede documentada.",
  },
  hero: {
    subtitle: "Saiba exatamente o que existe na sua empresa.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Sem inventário, cada decisão é um palpite",
      title: "Problemas que o inventário resolve",
      items: [
        { icon: "search", title: "Ninguém sabe o que existe", desc: "Computadores, licenças e equipamentos de rede espalhados, sem registro de onde estão e com quem." },
        { icon: "money", title: "Compras sem critério", desc: "Equipamentos trocados antes da hora ou mantidos além do limite, por falta de informação." },
        { icon: "key", title: "Licenças irregulares", desc: "Softwares instalados sem licença, ou licenças pagas e sem uso." },
        { icon: "network", title: "Rede sem documentação", desc: "Quando algo para, ninguém sabe como os equipamentos estão ligados." },
      ],
    },
    {
      type: "included",
      items: [
        "Inventário de computadores, notebooks e servidores",
        "Registro de equipamentos de rede: firewall, switches e access points",
        "Controle de licenças de software instaladas e contratadas",
        "Avaliação do estado e da idade de cada equipamento",
        "Documentação da topologia da rede",
        "Atualização contínua do inventário",
        "Relatório para decisões de upgrade, substituição e orçamento",
        "Apoio na preparação para auditorias de licenciamento",
      ],
    },
    {
      type: "steps",
      title: "Como montamos e mantemos o inventário",
      steps: [
        { title: "Coleta", desc: "Levantamento automático por agente nos computadores e servidores, complementado por verificação local." },
        { title: "Avaliação", desc: "Análise do estado, da configuração e da idade de cada equipamento e das licenças em uso." },
        { title: "Documentação", desc: "Inventário consolidado e topologia da rede desenhada e entregue à empresa." },
        { title: "Atualização", desc: "Entradas, saídas e trocas registradas continuamente, com revisão periódica." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Uso no dia a dia",
      title: "Como o inventário apoia as decisões da empresa",
      items: [
        { icon: "cpu", title: "Upgrade e substituição", desc: "Prioridade de troca definida pelo estado real de cada equipamento." },
        { icon: "calendar", title: "Orçamento anual", desc: "Previsão de investimentos em TI com base em dados, não em urgências." },
        { icon: "key", title: "Licenças", desc: "Regularização do que falta e corte do que está sobrando." },
        { icon: "document", title: "Documentação", desc: "Topologia e inventário disponíveis para auditorias e para quem assumir a TI." },
      ],
    },
    {
      type: "links",
      title: "Soluções que usam o inventário",
      items: [
        { icon: "key", title: "Licenças Microsoft", desc: "Windows 11 Pro, Windows Server, CALs e RDS dimensionados corretamente.", href: "/servicos/licencas-microsoft/" },
        { icon: "clipboard", title: "Processos e Governança de TI", desc: "Rotinas padronizadas de entrada e saída de equipamentos e colaboradores.", href: "/servicos/processos-governanca-ti/" },
        { icon: "wrench", title: "Laboratório de Manutenção", desc: "Diagnóstico e reparo com rastreabilidade por ordem de serviço.", href: "/servicos/laboratorio-manutencao/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre o Inventário e Gestão de Ativos.",
      items: [
        { q: "O levantamento atrapalha o trabalho dos colaboradores?", a: "Não. A maior parte da coleta é feita por agente, em segundo plano. A verificação local é agendada com a empresa." },
        { q: "Com que frequência o inventário é atualizado?", a: "As informações coletadas por agente são atualizadas de forma contínua. Mudanças físicas, como trocas e descartes, são registradas pelo processo de entrada e saída de equipamentos." },
        { q: "Recebo o inventário e a documentação?", a: "Sim. O inventário e a topologia da rede são entregues à empresa e mantidos atualizados durante o contrato." },
        { q: "O inventário ajuda em uma auditoria de licenças?", a: "Sim. O cruzamento entre o que está instalado e o que foi contratado mostra o que precisa ser regularizado antes de uma auditoria." },
      ],
    },
  ],
  cta: {
    title: "Tome decisões de TI com base no que realmente existe.",
    text: "Fale com um especialista Pulnet e organize o inventário da sua empresa.",
  },
};

export default content;
