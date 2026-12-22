import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/gestao-nuvem";

// O conteúdo desta página está em src/content/services/gestao-nuvem.ts
export const metadata = serviceMetadata(content);

export default function GestaoNuvemPage() {
  return <ServicePage content={content} />;
}
