import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/laboratorio-manutencao";

// O conteúdo desta página está em src/content/services/laboratorio-manutencao.ts
export const metadata = serviceMetadata(content);

export default function LaboratorioManutencaoPage() {
  return <ServicePage content={content} />;
}
