import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/seguranca-microsoft-365";

// O conteúdo desta página está em src/content/services/seguranca-microsoft-365.ts
export const metadata = serviceMetadata(content);

export default function SegurancaMicrosoft365Page() {
  return <ServicePage content={content} />;
}
