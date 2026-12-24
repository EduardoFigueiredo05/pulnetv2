import { Header } from "@/components/organisms/Header";
import { HomeHero } from "@/components/organisms/HomeHero";
import { Partners } from "@/components/organisms/Partners";
import { Stats } from "@/components/organisms/Stats"; // NOVO: Estrutura que faz a diferença
import { HomeAbout } from "@/components/organisms/homeAbout"; // NOVO: Quem somos
import { HomePain } from "@/components/organisms/HomePain";
import { HomeServices } from "@/components/organisms/HomeServices"; // NOVO: Layout Ziguezague
import { HomeProcess } from "@/components/organisms/HomeProcess"; // NOVO: 3 Passos
import { ContractModels } from "@/components/organisms/ContractModels";
import { HomePartnersCTA } from "@/components/organisms/HomePartnersCTA";
import { HomeCTA } from "@/components/organisms/HomeCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* O gancho comercial inicial */}
        <HomeHero />

        {/* Prova social imediata das tecnologias */}
        <Partners />

        {/* Números que comprovam a estrutura da Pulnet */}
        <Stats />

        {/* Gerando autoridade da marca */}
        <HomeAbout />

        {/* Agitando a dor do cliente (Por que nos contratar) */}
        <HomePain />

        {/* As 7 categorias de soluções */}
        <HomeServices />

        {/* Como funciona o trabalho com a Pulnet */}
        <HomeProcess />

        {/* Como o cliente pode comprar */}
        {/* Chamada para a página de parceiros */}
        <HomePartnersCTA />

        <ContractModels />

        {/* Fechamento final e redirecionamento para o Contato */}
        <HomeCTA />
      </main>

    </>
  );
}
