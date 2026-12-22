import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/servidores-virtualizacao";

// O conteúdo desta página está em src/content/services/servidores-virtualizacao.ts
export const metadata = serviceMetadata(content);

export default function ServidoresVirtualizacaoPage() {
  return <ServicePage content={content} />;
}
