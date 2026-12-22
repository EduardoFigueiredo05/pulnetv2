import { Header } from "@/components/organisms/Header";
import { AboutHero } from "@/components/organisms/AboutHero";
import { AboutHistory } from "@/components/organisms/AboutHistory";
import { AboutDifferentials } from "@/components/organisms/AboutDifferentials";
import { AboutMVV } from "@/components/organisms/AboutMVV";
import { Partners } from "@/components/organisms/Partners";

export const metadata = {
  title: 'Sobre a Pulnet | Pulnet Tecnologia',
  description: 'Conheça a história, os diferenciais, a missão e os parceiros da Pulnet Tecnologia, MSP em São Paulo desde 2017.',
  alternates: { canonical: '/sobre/' },
};

export default function SobrePage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <AboutHistory />
        <AboutDifferentials />
        <AboutMVV />
        <Partners />
      </main>
    </>
  );
}
