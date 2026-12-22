import { ServicePage, serviceMetadata } from "@/components/templates/ServicePage";
import content from "@/content/services/google-workspace";

// O conteúdo desta página está em src/content/services/google-workspace.ts
export const metadata = serviceMetadata(content);

export default function GoogleWorkspacePage() {
  return <ServicePage content={content} />;
}
