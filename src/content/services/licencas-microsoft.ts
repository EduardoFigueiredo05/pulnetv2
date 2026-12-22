import type { ServicePageContent } from "../types";

const content: ServicePageContent = {
  slug: "licencas-microsoft",
  seo: {
    title: "Licenças Windows 11 Pro, Windows Server, CALs e RDS | Pulnet Tecnologia",
    description:
      "Licenças originais de Windows 11 Pro, Windows Server, CALs de usuário ou dispositivo e RDS, dimensionadas para o seu ambiente e prontas para auditoria.",
  },
  hero: {
    subtitle: "O modelo de licenciamento correto para estações e servidores.",
    ctaText: "Solicitar cotação",
  },
  sections: [
    {
      type: "cards",
      eyebrow: "Licenciamento Microsoft é cheio de detalhes",
      title: "Erros comuns que geram custo ou risco",
      items: [
        { icon: "cpu", title: "Núcleos mal contados", desc: "Windows Server licenciado por servidor, quando a regra é por núcleo, com quantidades mínimas." },
        { icon: "users", title: "CALs esquecidas", desc: "Usuários ou dispositivos acessando o servidor sem a licença de acesso correspondente." },
        { icon: "laptop", title: "Acesso remoto sem RDS", desc: "Terminal Server ou área de trabalho remota em uso sem as licenças RDS." },
        { icon: "alert", title: "Risco em auditoria", desc: "Parque sem comprovação de licenças originais em uma verificação do fabricante." },
      ],
    },
    {
      type: "cards",
      eyebrow: "Produtos",
      title: "Licenças que fornecemos",
      items: [
        { icon: "laptop", title: "Windows 11 Pro", desc: "Para estações que precisam de recursos corporativos, como ingresso em domínio, BitLocker e gerenciamento centralizado." },
        { icon: "server", title: "Windows Server", desc: "Licenciado por núcleo, com quantidades mínimas por processador e por servidor, nas edições Standard e Datacenter." },
        { icon: "users", title: "CALs de acesso", desc: "Licenças de acesso ao Windows Server por usuário ou por dispositivo, conforme o perfil do ambiente." },
        { icon: "globe", title: "RDS CALs", desc: "Licenças de Área de Trabalho Remota para acesso a aplicações e áreas de trabalho no servidor." },
      ],
    },
    {
      type: "split",
      title: "Como dimensionamos o licenciamento",
      paragraphs: [
        "O modelo correto depende de como o ambiente é usado: quantos núcleos têm os servidores, quantas máquinas virtuais rodam neles, e se o acesso é feito por poucos usuários em vários dispositivos ou por vários usuários em dispositivos compartilhados.",
        "Fazemos o levantamento, aplicamos as regras do fabricante e apresentamos a quantidade de cada licença, para a empresa comprar apenas o necessário e ficar regularizada.",
      ],
      callout: {
        icon: "clipboard",
        title: "Inventário e Gestão de Ativos",
        text: "O inventário cruza o que está instalado com o que foi comprado e mostra o que precisa ser regularizado.",
        href: "/servicos/inventario-gestao-ativos/",
        linkText: "Ver Inventário e Gestão de Ativos",
      },
      panelTitle: "O que você ganha:",
      panelItems: [
        { title: "Licenças originais", desc: "Produtos legítimos, com comprovação para auditoria." },
        { title: "Quantidade correta", desc: "Nem licença sobrando, nem faltando." },
        { title: "Modelo adequado", desc: "Por núcleo, usuário ou dispositivo, conforme o uso real." },
        { title: "Orientação contínua", desc: "Apoio quando o ambiente cresce ou muda." },
      ],
    },
    {
      type: "steps",
      title: "Do levantamento à regularização",
      steps: [
        { title: "Levantamento", desc: "Servidores, núcleos, máquinas virtuais, usuários e dispositivos." },
        { title: "Dimensionamento", desc: "Cálculo das licenças pelas regras do fabricante." },
        { title: "Proposta", desc: "Quantidades e modelo de licenciamento explicados." },
        { title: "Regularização", desc: "Fornecimento, ativação e documentação das licenças." },
      ],
    },
    {
      type: "links",
      title: "Também licenciamos",
      items: [
        { icon: "users", title: "Microsoft 365", desc: "Licenças CSP no plano certo para cada usuário.", href: "/servicos/microsoft-365/" },
        { icon: "users", title: "Google Workspace", desc: "Licenças e gestão do console.", href: "/servicos/google-workspace/" },
        { icon: "key", title: "Licenças de Antivírus e EDR", desc: "Bitdefender GravityZone e Kaspersky.", href: "/servicos/licencas-antivirus/" },
      ],
    },
    {
      type: "faq",
      intro: "Dúvidas comuns sobre licenças Microsoft para estações e servidores.",
      items: [
        { q: "Quantas CALs eu preciso?", a: "Depende do modelo escolhido. Na CAL de usuário, cada pessoa que acessa o servidor precisa de uma licença, independentemente de quantos dispositivos use. Na CAL de dispositivo, cada equipamento que acessa precisa de uma, independentemente de quantas pessoas o usem. Fazemos a conta com base no seu ambiente." },
        { q: "Como funciona o licenciamento do Windows Server por núcleo?", a: "Todos os núcleos físicos do servidor precisam ser licenciados, respeitando quantidades mínimas por processador e por servidor. A edição (Standard ou Datacenter) também define quantas máquinas virtuais podem rodar no equipamento." },
        { q: "Preciso de RDS CAL para acesso remoto?", a: "Sim, quando os usuários acessam aplicações ou áreas de trabalho hospedadas no servidor pelos Serviços de Área de Trabalho Remota. As RDS CALs são adicionais às CALs de acesso ao Windows Server." },
        { q: "Vocês ajudam em caso de auditoria?", a: "Sim. Apoiamos o levantamento do parque, a organização da comprovação das licenças e a regularização do que estiver pendente." },
      ],
    },
  ],
  cta: {
    title: "Licencie o seu ambiente Microsoft do jeito certo.",
    text: "Fale com um especialista Pulnet e receba o dimensionamento das licenças do seu ambiente.",
    buttonText: "Solicitar cotação",
  },
};

export default content;
