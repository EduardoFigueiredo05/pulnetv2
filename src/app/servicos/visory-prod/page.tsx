import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/visory-prod";

// O conteúdo desta página está em src/content/services/visory-prod.ts
export const metadata = serviceMetadata(content);

export default function VisoryProdPage() {
  return <ServicePage content={content} />;
}
