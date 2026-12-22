import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/processos-governanca-ti";

// O conteúdo desta página está em src/content/services/processos-governanca-ti.ts
export const metadata = serviceMetadata(content);

export default function ProcessosGovernancaTiPage() {
  return <ServicePage content={content} />;
}
