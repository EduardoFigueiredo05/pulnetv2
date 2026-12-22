import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/suporte-avancado";

// O conteúdo desta página está em src/content/services/suporte-avancado.ts
export const metadata = serviceMetadata(content);

export default function SuporteAvancadoPage() {
  return <ServicePage content={content} />;
}
