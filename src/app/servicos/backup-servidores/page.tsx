import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/backup-servidores";

// O conteúdo desta página está em src/content/services/backup-servidores.ts
export const metadata = serviceMetadata(content);

export default function BackupServidoresPage() {
  return <ServicePage content={content} />;
}
