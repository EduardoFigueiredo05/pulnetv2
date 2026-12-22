import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/backup-m365-google-workspace";

// O conteúdo desta página está em src/content/services/backup-m365-google-workspace.ts
export const metadata = serviceMetadata(content);

export default function BackupM365GoogleWorkspacePage() {
  return <ServicePage content={content} />;
}
