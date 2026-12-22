import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/wifi-corporativo-hotspot";

// O conteúdo desta página está em src/content/services/wifi-corporativo-hotspot.ts
export const metadata = serviceMetadata(content);

export default function WifiCorporativoHotspotPage() {
  return <ServicePage content={content} />;
}
