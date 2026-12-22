import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/licencas-acronis";

// O conteúdo desta página está em src/content/services/licencas-acronis.ts
export const metadata = serviceMetadata(content);

export default function LicencasAcronisPage() {
  return <ServicePage content={content} />;
}
