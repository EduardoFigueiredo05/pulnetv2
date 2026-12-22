import { LegacyRedirect, legacyMetadata } from "@/components/templates/LegacyRedirect";
import { legacyRedirects } from "@/data/redirects";

// Endereço antigo. Pode ser apagado depois que o redirecionamento 301 do .htaccess estiver ativo.
const to = legacyRedirects["servidores-on-premise"];
export const metadata = legacyMetadata(to);

export default function Page() {
  return <LegacyRedirect to={to} />;
}
