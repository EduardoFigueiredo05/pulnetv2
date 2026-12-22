import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/migracao-nuvem";

// O conteúdo desta página está em src/content/services/migracao-nuvem.ts
export const metadata = serviceMetadata(content);

export default function MigracaoNuvemPage() {
  return <ServicePage content={content} />;
}
