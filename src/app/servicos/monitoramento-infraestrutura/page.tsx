import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/monitoramento-infraestrutura";

// O conteúdo desta página está em src/content/services/monitoramento-infraestrutura.ts
export const metadata = serviceMetadata(content);

export default function MonitoramentoInfraestruturaPage() {
  return <ServicePage content={content} />;
}
