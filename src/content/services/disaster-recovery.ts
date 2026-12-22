import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "disaster-recovery",
  seo: {
    title: "Disaster Recovery para servidores | Pulnet Tecnologia",
    description:
      "Após desastre, ransomware ou falha grave, seus servidores voltam a funcionar na nuvem do provedor de backup, com acesso via VPN, conforme o plano.",
  },
  hero: {
    subtitle: "A operação continua enquanto o ambiente principal é recuperado.",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Quando o backup não basta",
      title: "Situações em que o Disaster Recovery faz a diferença",
      items: [
        { icon: "alert", title: "Ataque de ransomware", desc: "Servidores criptografados e a operação parada enquanto o ambiente é limpo e reconstruído." },
        { icon: "server", title: "Falha grave de hardware", desc: "Um servidor que não liga mais pode levar dias para ser substituído." },
        { icon: "building", title: "Desastre no local", desc: "Incêndio, alagamento ou falta prolongada de energia no escritório." },
      ],
    },
    {
      type: "split",
      title: "Como funciona o Disaster Recovery",
      paragraphs: [
        "Os servidores protegidos são replicados para a nuvem do provedor de backup. Em caso de desastre, eles são ativados nesse ambiente (processo chamado de failover) e voltam a funcionar em minutos, conforme o plano contratado.",
        "Os usuários acessam os sistemas por VPN enquanto o ambiente principal é recuperado. Quando tudo estiver normalizado, os dados são devolvidos ao ambiente principal (failback).",
      ],
      callout: {
        icon: "document",
        title: "Condições do plano contratado",
        text: "O tempo de recuperação e o ponto de recuperação (até quando os dados estarão atualizados) dependem do plano, da frequência de replicação e dos recursos reservados na nuvem. Esses parâmetros são definidos e documentados na contratação.",
      },
      panelTitle: "O que está previsto:",
      panelItems: [
        { title: "Failover na nuvem", desc: "Servidores ativados no ambiente do provedor de backup." },
        { title: "Acesso via VPN", desc: "Usuários conectados aos sistemas durante a contingência." },
        { title: "Testes periódicos", desc: "Simulações para validar que o plano funciona." },
        { title: "Retorno planejado", desc: "Volta ao ambiente principal após a recuperação." },
      ],
    },
    {
      type: "included",
      items: [
        "Replicação dos servidores para a nuvem do provedor de backup",
        "Plano de recuperação documentado, com servidores prioritários",
        "Configuração da VPN de acesso ao ambiente de contingência",
        "Testes periódicos de failover",
        "Condução do failover e do failback pela equipe Pulnet",
        "Relatórios dos testes realizados",
      ],
    },
    {
      type: "steps",
      title: "Como montamos o plano",
      steps: [
        { title: "Análise de impacto", desc: "Identificamos os sistemas críticos e quanto tempo de parada a empresa suporta." },
        { title: "Desenho do plano", desc: "Definimos os servidores protegidos, a ordem de recuperação e os tempos esperados." },
        { title: "Implantação", desc: "Configuramos a replicação, os recursos na nuvem e a VPN." },
        { title: "Testes", desc: "Executamos simulações periódicas e ajustamos o plano." },
      ],
    },
    {
      type: "links",
      title: "Disaster Recovery começa com um bom backup",
      items: [
        { icon: "database", title: "Backup de Servidores e VMs", desc: "Imagem completa, bancos de dados e cópia em nuvem.", href: "/servicos/backup-servidores/" },
        { icon: "cloud", title: "Servidores em Nuvem", desc: "Para quem prefere manter os servidores na nuvem em definitivo.", href: "/servicos/servidores-em-nuvem/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre Disaster Recovery.",
      items: [
        { q: "Qual a diferença entre backup e Disaster Recovery?", a: "O backup guarda cópias dos dados para restauração. O Disaster Recovery mantém os servidores prontos para funcionar em outro ambiente, permitindo que a operação continue enquanto o ambiente principal é recuperado." },
        { q: "Em quanto tempo os servidores voltam a funcionar?", a: "Em minutos, quando o plano contratado prevê os recursos reservados na nuvem. O tempo exato depende do plano, do número de servidores e da ordem de recuperação definida." },
        { q: "Como os usuários acessam os sistemas durante a contingência?", a: "Por VPN, configurada previamente para o ambiente de recuperação." },
        { q: "Com que frequência o plano é testado?", a: "A periodicidade dos testes é definida na contratação, e cada teste gera um relatório." },
      ],
    },
  ],
  cta: {
    title: "Tenha um plano para quando o pior acontecer.",
    text: "Fale com um especialista Pulnet e monte o plano de Disaster Recovery da sua empresa.",
  },
};

export default content;
