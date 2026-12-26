# Deploy no Cloudflare (via GitHub)

Este projeto é uma aplicação **React + Vite (SPA)** pronta para publicação no **Cloudflare Pages** ou **Cloudflare Workers (Static Assets)** usando Firebase diretamente no navegador.

## 1. Configurações de build no Cloudflare

Ao conectar o repositório do GitHub no painel da Cloudflare, use:

- **Framework preset**: `Vite` (ou `None`)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Deploy command (Workers Builds)**: `npx wrangler deploy` (o `wrangler.jsonc` também executa `npm run build` automaticamente via `build.command`)
- **Comando local de deploy**: `npm run deploy`
- **Versão do Node.js**: `22` (já definida em `.node-version`)

> Nenhuma variável de ambiente de servidor é necessária para o site público ou para o Firebase.

## 2. Rotas da aplicação (SPA)

- Para **Cloudflare Workers (Static Assets)**: o arquivo `wrangler.jsonc` já define `"build": { "command": "npm run build" }` e `"not_found_handling": "single-page-application"` apontando para `./dist`.
- Para **Cloudflare Pages**: sem um arquivo `404.html`, o fallback de SPA para `/index.html` já é automático (o antigo `public/_redirects` com `/* /index.html 200` foi removido porque a API da Cloudflare Workers o rejeita como loop infinito).
- Os cabeçalhos de segurança e cache estão em `public/_headers`.

## 3. Passo obrigatório para o login do `/admin`

Depois que o site estiver no ar, autorize o domínio da Cloudflare no Firebase para evitar erro de domínio não autorizado no login com Google:

1. Acesse o **Firebase Console** → projeto `big-mark-2nm8c`.
2. Vá em **Authentication** → **Settings** → **Authorized domains**.
3. Adicione o domínio gerado (ex.: `seu-projeto.pages.dev`) e, se usar domínio próprio, adicione também `odysseytur.com.br` e `www.odysseytur.com.br`.
