# Atualização do site – dezembro/2026

Implementação do *Plano de Atualização do Site Pulnet v2* e da *Estrutura de Soluções v5*.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Telefones, e-mails, endereço, WhatsApp, portal, encarregado (LGPD), destino do formulário | `src/data/site.ts` |
| Categorias, páginas, textos curtos do menu, parceiros, modelos de contratação | `src/data/solutions.ts` |
| Conteúdo de cada página de solução | `src/content/services/<slug>.ts` |
| Layout das páginas de solução | `src/components/templates/ServicePage.tsx` |
| Endereços antigos e redirecionamentos 301 | `netlify.toml` |

O menu, o rodapé, a página /servicos, os pilares da home e o sitemap são gerados a partir de `solutions.ts`.

**Nova página de solução:** inclua a página em `solutions.ts`, crie `src/content/services/<slug>.ts` (copie um existente) e crie `src/app/servicos/<slug>/page.tsx` igual aos demais.

## Publicação (Netlify)

O arquivo `netlify.toml` já define o build (`npm run build`), a pasta publicada (`out`) e os redirecionamentos 301 dos endereços antigos. Basta conectar o repositório do GitHub na Netlify; as configurações são lidas do arquivo.

Teste após publicar: `/servicos/gerenciamento-ti/` deve redirecionar para `/servicos/helpdesk-suporte-tecnico/`.

## Pendências de validação interna

- Servidores em Nuvem: a resposta do FAQ diz que os dados ficam em data centers no Brasil; confirmar com o fornecedor.
- Logos do Google Workspace e da Intelbras: salvar em `public/imgs_logos/` e preencher o campo `logo` em `solutions.ts` (hoje aparecem como texto).
- Certificações da equipe: a expressão "profissionais certificados" foi retirada; incluir as certificações reais quando houver.
- Fotos do Laboratório de Manutenção e print anonimizado do painel de monitoramento.
- Formulário de contato: sem serviço de envio configurado, ele abre o e-mail do visitante já preenchido. Opção de envio direto ainda em definição (na Netlify, o Netlify Forms é uma alternativa). Quando definida, configure `formEndpoint` em `src/data/site.ts`.
- Política de Privacidade: texto-base pela LGPD; validar com o jurídico (prazo de retenção de 2 anos e e-mail do encarregado).
- Pontos ainda em aberto no Plano: ISO 9001 no texto de backup, "em minutos" no Disaster Recovery (condicionado ao plano), compatibilidade do Wi-Fi com a infraestrutura existente e termo de ciência do Visory Prod.
- WhatsApp: os botões "Falar no WhatsApp" usam o número de suporte, único disponível hoje. Trocar em `site.ts` quando o comercial existir.
