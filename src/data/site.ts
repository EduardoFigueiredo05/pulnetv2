// Dados institucionais centralizados.
// Qualquer mudança de telefone, e-mail, endereço ou link deve ser feita AQUI,
// e não espalhada pelos componentes.

export const SITE_URL = "https://www.pulnet.com.br";

export const site = {
  name: "Pulnet Tecnologia",
  legalName: "Pulnet Tecnologia da Informação Ltda.",
  cnpj: "29.205.569/0001-75",
  foundedYear: 2017,

  phone: {
    display: "(11) 5081-2338",
    href: "tel:+551150812338",
  },

  // Hoje existe apenas o WhatsApp de suporte. O comercial ainda será implantado.
  whatsappSupport: {
    display: "(11) 5128-0402",
    href: "https://wa.me/551151280402",
  },

  emails: {
    commercial: "contato@pulnet.com.br",
    support: "suporte@pulnet.com.br",
  },

  businessHours: "de segunda a sexta, das 8h às 18h",
  businessHoursCapitalized: "De segunda a sexta, das 8h às 18h",

  address: {
    full: "Rua Leite Ferraz, 221, Cj. 05 – Vila Mariana – São Paulo/SP – CEP 04117-120",
    line1: "Rua Leite Ferraz, 221, Cj. 05 – Vila Mariana",
    line2: "São Paulo/SP – CEP 04117-120",
  },

  customerPortal: "https://pulnet.suport.cloud",

  social: {
    linkedin: "https://www.linkedin.com/company/pulnet-tecnologia/",
  },

  // Encarregado pelo tratamento de dados pessoais (LGPD)
  dpo: {
    name: "Jonilson Leonis",
    email: "contato@pulnet.com.br",
  },

  // Destino do formulário de contato. O site é estático (export), então o envio
  // depende de um serviço externo (ex.: Formspree, Getform ou um endpoint próprio).
  // Enquanto estiver vazio, o formulário abre o e-mail do visitante já preenchido
  // e endereçado ao comercial.
  formEndpoint: "",
};

export const copyright = `© ${new Date().getFullYear()} ${site.legalName} – CNPJ ${site.cnpj}. Todos os direitos reservados.`;
