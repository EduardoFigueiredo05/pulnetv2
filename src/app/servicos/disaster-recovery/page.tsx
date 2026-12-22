import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/disaster-recovery";

// O conteúdo desta página está em src/content/services/disaster-recovery.ts
export const metadata = serviceMetadata(content);

export default function DisasterRecoveryPage() {
  return <ServicePage content={content} />;
}
