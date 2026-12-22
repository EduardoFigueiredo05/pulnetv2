import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/inventario-gestao-ativos";

// O conteúdo desta página está em src/content/services/inventario-gestao-ativos.ts
export const metadata = serviceMetadata(content);

export default function InventarioGestaoAtivosPage() {
  return <ServicePage content={content} />;
}
