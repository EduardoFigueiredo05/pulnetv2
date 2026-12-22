import { Header } from "@/components/organisms/Header";
import { ServicesHero } from "@/components/organisms/ServicesHero";
import { ServicesIntro } from "@/components/organisms/ServicesIntro";
import { ServicesList } from "@/components/organisms/ServicesList";

export const metadata = {
  title: 'Soluções | Pulnet Tecnologia',
  description: 'Gestão de TI, segurança, backup, nuvem, colaboração, infraestrutura e licenciamento: conheça todas as soluções da Pulnet para empresas.',
  alternates: { canonical: '/servicos/' },
};

export default function ServicosPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServicesIntro />
        <ServicesList />
      </main>
    </>
  );
}