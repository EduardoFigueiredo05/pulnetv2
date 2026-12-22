import { Contact } from "@/components/organisms/Contact";
import { Header } from "@/components/organisms/Header";

export const metadata = {
  title: 'Contato | Pulnet Tecnologia',
  description: 'Fale com a Pulnet: solicite contato comercial, proposta ou avaliação do seu ambiente de TI. Retorno em até 1 dia útil.',
  alternates: { canonical: '/contato/' },
};

export default function ContatoPage() {
  return (
    <>
      <Header />
      <main>
        <Contact />
      </main>
    </>
  );
}