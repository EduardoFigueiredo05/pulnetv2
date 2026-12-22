import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/haas";

// O conteúdo desta página está em src/content/services/haas.ts
export const metadata = serviceMetadata(content);

export default function HaasPage() {
  return <ServicePage content={content} />;
}
