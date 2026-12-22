import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/redes-corporativas";

// O conteúdo desta página está em src/content/services/redes-corporativas.ts
export const metadata = serviceMetadata(content);

export default function RedesCorporativasPage() {
  return <ServicePage content={content} />;
}
