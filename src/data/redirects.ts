// Endereços antigos do site e o novo destino de cada um.
// Os redirecionamentos 301 de verdade ficam em public/.htaccess (servidor Apache/LiteSpeed da Napoleon).
// As páginas antigas em src/app/servicos/<antigo>/ apenas redirecionam no navegador, como reserva,
// e podem ser apagadas depois que o .htaccess estiver ativo no servidor.
export const legacyRedirects: Record<string, string> = {
  "gerenciamento-ti": "/servicos/helpdesk-suporte-tecnico/",
  "firewall-pfsense": "/servicos/firewall-gerenciado/",
  "seguranca-usuario": "/servicos/protecao-endpoints/",
  "backup-nuvem": "/servicos/backup-servidores/",
  "vmware-backup": "/servicos/backup-servidores/",
  "backup-365": "/servicos/backup-m365-google-workspace/",
  "cloud-computing": "/servicos/servidores-em-nuvem/",
  "solucoes-ambiente-365": "/servicos/microsoft-365/",
  "gerenciamento-rede": "/servicos/redes-corporativas/",
  "servidores-on-premise": "/servicos/servidores-virtualizacao/",
  "bitdefender-security": "/servicos/protecao-endpoints/",
  "cloud-backup": "/servicos/backup-servidores/",
  "fortinet-fortigate": "/servicos/firewall-gerenciado/",
  "servico-hardware": "/servicos/haas/",
};
