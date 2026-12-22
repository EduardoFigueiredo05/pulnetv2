import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/servidores-em-nuvem";

// O conteúdo desta página está em src/content/services/servidores-em-nuvem.ts
export const metadata = serviceMetadata(content);

export default function ServidoresEmNuvemPage() {
  return <ServicePage content={content} />;
}
