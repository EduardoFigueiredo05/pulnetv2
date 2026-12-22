import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/licencas-fortinet";

// O conteúdo desta página está em src/content/services/licencas-fortinet.ts
export const metadata = serviceMetadata(content);

export default function LicencasFortinetPage() {
  return <ServicePage content={content} />;
}
