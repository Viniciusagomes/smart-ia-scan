# Smart IA Scan (PWA) — ProteMaxxi

App web (PWA) para dar entrada de estoque no Olist Tiny a partir de foto de nota/pedido.
**Sem build** (HTML + Tailwind CDN + Supabase JS via CDN) — roda direto e instala no celular.

## Estrutura
- `index.html` — login (Supabase Auth)
- `dashboard.html` — painel
- `escanear.html` · `conferencia.html` · `confirmar.html` · `sucesso.html` · `historico.html` — fluxo (em construção)
- `assets/` — `tailwind-config.js` (tema), `config.js` (URL+chave pública), `supabase.js` (cliente+helpers), `icon.svg`
- `manifest.webmanifest`, `sw.js` — PWA

## Backend (Supabase: projeto "Smart IA Scan")
- URL: https://vqbkcfzxbnuaptgjspsk.supabase.co
- Tabelas: perfis, produtos_intelbras, config_precos, entradas, entrada_itens, pendencias (RLS ligada)
- Segredos (token Tiny, chave da IA) ficam só nas **Edge Functions**, nunca no front.

## Rodar localmente (teste)
```
cd smart-ia-scan
python -m http.server 5173
```
Abra http://localhost:5173

## Criar o primeiro usuário (equipe)
No painel do Supabase → Authentication → Users → **Add user** → marque **Auto Confirm**.
Depois é só entrar pelo app com esse email/senha.

## Deploy (grátis)
Publicar a pasta como site estático em Vercel / Netlify / Cloudflare Pages.
