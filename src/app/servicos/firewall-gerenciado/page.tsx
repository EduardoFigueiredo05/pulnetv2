import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/firewall-gerenciado";

// O conteúdo desta página está em src/content/services/firewall-gerenciado.ts
export const metadata = serviceMetadata(content);

export default function FirewallGerenciadoPage() {
  return <ServicePage content={content} />;
}
