import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "processos-governanca-ti",
  seo: {
    title: "Processos e Governança de TI | Pulnet Tecnologia",
    description:
      "Processos padronizados para preparação de computadores, entrada e saída de colaboradores, rotinas documentadas e planejamento anual de TI.",
  },
  hero: {
    subtitle: "Procedimentos definidos, atendimento com qualidade constante.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Quando cada um faz de um jeito",
      title: "Problemas que processos bem definidos evitam",
      items: [
        { icon: "laptop", title: "Computadores diferentes entre si", desc: "Cada máquina configurada de um jeito, com programas e ajustes diferentes." },
        { icon: "userPlus", title: "Novo colaborador sem acesso", desc: "Primeiro dia sem e-mail, sem computador pronto e sem acesso aos sistemas." },
        { icon: "lock", title: "Ex-colaborador com acesso", desc: "Contas e dados que continuam disponíveis depois do desligamento." },
        { icon: "refresh", title: "Retrabalho", desc: "O mesmo problema resolvido várias vezes porque a solução nunca foi registrada." },
      ],
    },
    {
      type: "included",
      items: [
        "Padrão de preparação de computadores (imagem, programas e configurações)",
        "Processo de entrada de colaboradores: contas, acessos e equipamento",
        "Processo de saída de colaboradores: bloqueio de acessos e preservação de dados",
        "Rotinas de manutenção do ambiente documentadas",
        "Auditoria e documentação do ambiente",
        "Planejamento anual de TI, com prioridades e orçamento",
        "Registro das soluções na base de conhecimento",
        "Revisão periódica dos procedimentos",
      ],
    },
    {
      type: "split",
      title: "Entrada e saída de colaboradores sem improviso.",
      paragraphs: [
        "Com um checklist definido, o novo colaborador começa com computador preparado, e-mail, acessos aos sistemas e permissões de acordo com a função.",
        "No desligamento, os acessos são bloqueados no momento combinado, os dados são preservados e o equipamento volta para o inventário. Isso reduz o risco de vazamento e facilita a transição para quem assume as atividades.",
      ],
      callout: {
        icon: "database",
        title: "Dados de colaboradores desligados",
        text: "Com o backup de Microsoft 365 e Google Workspace, e-mails e arquivos de quem saiu continuam disponíveis para recuperação.",
        href: "/servicos/backup-m365-google-workspace/",
        linkText: "Ver Backup de M365 e Google Workspace",
      },
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Agilidade", desc: "Atendimentos mais rápidos porque o caminho já está definido." },
        { title: "Qualidade constante", desc: "O mesmo resultado, independentemente de quem atende." },
        { title: "Menos retrabalho", desc: "Soluções registradas e reaproveitadas." },
        { title: "Segurança", desc: "Acessos concedidos e retirados de forma controlada." },
      ],
    },
    {
      type: "steps",
      title: "Como estruturamos os processos",
      steps: [
        { title: "Diagnóstico", desc: "Entendemos como as rotinas de TI acontecem hoje e onde estão as falhas." },
        { title: "Definição", desc: "Desenhamos os procedimentos com a empresa, de acordo com a realidade de cada área." },
        { title: "Documentação", desc: "Registramos checklists, padrões e responsáveis." },
        { title: "Aplicação e revisão", desc: "Os processos passam a guiar os atendimentos e são revisados periodicamente." },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre Processos e Governança de TI.",
      items: [
        { q: "Minha empresa é pequena. Processos não vão burocratizar a TI?", a: "Não. Os processos são proporcionais ao porte da empresa. O objetivo é evitar improviso e retrabalho, não criar etapas desnecessárias." },
        { q: "O que entra no planejamento anual de TI?", a: "Prioridades de melhoria, substituição de equipamentos, renovações de licenças e contratos, projetos previstos e a estimativa de investimento para o ano." },
        { q: "Os documentos ficam com a empresa?", a: "Sim. Procedimentos, documentação do ambiente e planejamento são entregues e ficam disponíveis para a empresa." },
      ],
    },
  ],
  cta: {
    title: "Organize a TI com processos que funcionam no dia a dia.",
    text: "Fale com um especialista Pulnet e estruture as rotinas de TI da sua empresa.",
  },
};

export default content;
