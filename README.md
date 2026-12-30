# Terrença

Portal imobiliário e gestão comercial com interface responsiva, PWA e API em Cloudflare Workers. A interface está preparada para Netlify. A persistência utiliza D1 e os anexos privados utilizam R2.

## Desenvolvimento

Requer Node.js 24. Extraia `assets.tar.gz` com `tar -xzf assets.tar.gz` se a pasta assets não estiver presente. Execute `npm run build`, `npm test` e `npm run dev`.

## Publicação

A configuração da interface está em `netlify.toml`. O build extrai os recursos quando necessário e gera os cabeçalhos de segurança e o encaminhamento de /api para o Worker. O Worker usa as vinculações em `wrangler.toml`. Aplique as migrações D1 em ordem antes de publicar a API. Se alterar o domínio público, atualize PUBLIC_ORIGIN e o endereço em scripts/netlify-build.mjs.

## Acesso

A demonstração oferece seleção de perfis com credenciais sintéticas e ambientes separados por sessão. Para operação própria, cadastre uma imobiliária com conta de responsável. O responsável pode criar acessos vinculados aos cadastros da sua organização. A senha é armazenada com PBKDF2 e sal individual. Os arquivos ficam em R2 com acesso mediado pela API.

O reconhecimento e a leitura de voz dependem do suporte do navegador e das permissões locais. O assistente consulta os dados autorizados por regras locais. Integrações externas exigem configuração própria. O mapa é esquemático e as posições de demonstração são aproximadas.

## Créditos

Desenvolvido por LMX Soluções Digitais/Segundo Almeida. Consulte licenses/ para as licenças tipográficas.
