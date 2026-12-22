# Atualização do site – dezembro/2026

Implementação do *Plano de Atualização do Site Pulnet v2* e da *Estrutura de Soluções v5*.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Telefones, e-mails, endereço, WhatsApp, portal, encarregado (LGPD), destino do formulário | `src/data/site.ts` |
| Categorias, páginas, textos curtos do menu, parceiros, modelos de contratação | `src/data/solutions.ts` |
| Conteúdo de cada página de solução | `src/content/services/<slug>.ts` |
| Layout das páginas de solução | `src/components/templates/ServicePage.tsx` |
| Endereços antigos e destinos | `src/data/redirects.ts` e `public/.htaccess` |

O menu, o rodapé, a página /servicos, os pilares da home e o sitemap são gerados a partir de `solutions.ts`.

**Nova página de solução:** inclua a página em `solutions.ts`, crie `src/content/services/<slug>.ts` (copie um existente) e crie `src/app/servicos/<slug>/page.tsx` igual aos demais.

## Publicação (Napoleon)

1. `npm run build` gera a pasta `out/`.
2. Envie o conteúdo de `out/` para o servidor, **incluindo o arquivo oculto `.htaccess`** (redirecionamentos 301 e página 404).
3. Se já existir um `.htaccess` no servidor (ex.: regras de HTTPS), junte os dois arquivos.
4. Teste: `https://www.pulnet.com.br/servicos/gerenciamento-ti/` deve redirecionar para `/servicos/helpdesk-suporte-tecnico/`.

Depois que os 301 estiverem funcionando, as pastas abaixo podem ser apagadas de `src/app/servicos/` (hoje só redirecionam no navegador):
`gerenciamento-ti, firewall-pfsense, seguranca-usuario, backup-nuvem, vmware-backup, backup-365, cloud-computing, solucoes-ambiente-365, gerenciamento-rede, servidores-on-premise, bitdefender-security, cloud-backup, fortinet-fortigate, servico-hardware`.

Componentes que deixaram de ser usados e podem ser apagados de `src/components/`:
`organisms/MicrosoftServices, Services, ServiceBackup*, ServiceBitdefender*, ServiceDetail*, ServiceFortinet*, ServiceHaaS*, ServiceITSupport*, ServiceOnPremise*, Hero, WhyChooseUs` e `molecules/Tabs, FeatureCard, ServiceCard`.

## Pendências de validação interna

- Servidores em Nuvem: a resposta do FAQ diz que os dados ficam em data centers no Brasil; confirmar com o fornecedor.
- Logos do Google Workspace e da Intelbras: salvar em `public/imgs_logos/` e preencher o campo `logo` em `solutions.ts` (hoje aparecem como texto).
- Certificações da equipe: a expressão "profissionais certificados" foi retirada; incluir as certificações reais quando houver.
- Fotos do Laboratório de Manutenção e print anonimizado do painel de monitoramento.
- Formulário de contato: sem serviço de envio configurado, ele abre o e-mail do visitante já preenchido. Opção de envio direto ainda em definição (hospedagem Napoleon com cPanel). Quando definida, configure `formEndpoint` em `src/data/site.ts`.
- Política de Privacidade: texto-base pela LGPD; validar com o jurídico (prazo de retenção de 2 anos e e-mail do encarregado).
- Pontos ainda em aberto no Plano: ISO 9001 no texto de backup, "em minutos" no Disaster Recovery (condicionado ao plano), compatibilidade do Wi-Fi com a infraestrutura existente e termo de ciência do Visory Prod.
- WhatsApp: os botões "Falar no WhatsApp" usam o número de suporte, único disponível hoje. Trocar em `site.ts` quando o comercial existir.
