import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/licencas-microsoft";

// O conteúdo desta página está em src/content/services/licencas-microsoft.ts
export const metadata = serviceMetadata(content);

export default function LicencasMicrosoftPage() {
  return <ServicePage content={content} />;
}
