import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/helpdesk-suporte-tecnico";

// O conteúdo desta página está em src/content/services/helpdesk-suporte-tecnico.ts
export const metadata = serviceMetadata(content);

export default function HelpdeskSuporteTecnicoPage() {
  return <ServicePage content={content} />;
}
