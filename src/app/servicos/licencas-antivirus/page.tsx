import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/licencas-antivirus";

// O conteúdo desta página está em src/content/services/licencas-antivirus.ts
export const metadata = serviceMetadata(content);

export default function LicencasAntivirusPage() {
  return <ServicePage content={content} />;
}
