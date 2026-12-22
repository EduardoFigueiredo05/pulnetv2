import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/protecao-endpoints";

// O conteúdo desta página está em src/content/services/protecao-endpoints.ts
export const metadata = serviceMetadata(content);

export default function ProtecaoEndpointsPage() {
  return <ServicePage content={content} />;
}
