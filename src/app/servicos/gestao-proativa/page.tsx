import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/gestao-proativa";

// O conteúdo desta página está em src/content/services/gestao-proativa.ts
export const metadata = serviceMetadata(content);

export default function GestaoProativaPage() {
  return <ServicePage content={content} />;
}
