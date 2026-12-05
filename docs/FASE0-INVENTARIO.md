# FASE 0 · Inventario marketing / SEO (2026-12-05)

**Repo:** Dostindev8/Logic-codespot.com  
**Stack verificado:** React 19.2 + Vite 8.0 · SPA · npm · Vercel (`logic-codespot-com`)  
**Router:** no App Router / no Pages — SPA con hash sections  
**Analítica:** no hay `@vercel/analytics` ni GA instalado

## Tabla archivo → valor → acción

| Archivo:línea | Valor actual | Acción |
|---|---|---|
| `src/config/constants.js:1-10` | WA `18494737963`, IG `instagram.com/logicodespot` (sin `/`) | Extender exports oficiales (`SITE_URL`, handle, E164, tel visible) |
| `src/config/site.js:19-76` | `SITE_URL` www; SOCIALS usa `INSTAGRAM_URL` | Unificar exports; aria/labels desde config |
| `index.html:11-40,57-116` | Meta/OG/canonical/JSON-LD hardcodeados www | Alinear nombre legal, languages, areaServed Worldwide; sameAs IG con `/` |
| `public/robots.txt` | Allow + Host www + Sitemap | Mantener; alinear con SITE_URL |
| `public/sitemap.xml` | Solo `/` lastmod 2026-12-01 | Actualizar lastmod |
| `public/site.webmanifest` | name LCS | OK (sin URLs incorrectas) |
| `vercel.json:5-13` | Redirect vercel.app→www; factp→#facilito | Excluir `/api` del rewrite SPA; CSP img Instagram |
| `src/content/facilito.js:3` | `facilitord-web.vercel.app` | Conservar (producto externo, no marketing LCS) |
| `src/components/sections/Portfolio.jsx:49` | `vendelette.vercel.app` | Conservar (producto externo) |
| `src/components/sections/FactP.jsx` | FactP CTA | **No tocar** (pedido explícito) |
| Footer / MobileSidebar SOCIALS | IG vía config; aria-label genérico | aria-label claro + trailing slash |
| Hero/Services/Benefits/CTA/WhatsAppButton | `WHATSAPP_HELLO` | OK vía config; eventos click opcionales |
| Testimonials | construye `wa.me` con `WHATSAPP_NUMBER` | OK |
| `PHONE` | visible string, **sin** `tel:` en UI | Añadir enlace tel en footer |
| Feed Instagram | **ausente** | Crear sección + API serverless |
| `lcs.dominican` | **0 hits** en código actual | N/A (ya corregido en main) |
| Lint / tsc | **no existen** scripts | Verificar con `npm test` + `npm run build` + `npm run verify` |

## Hosts en vivo (curl 2026-12-05)

| Host | Resultado |
|---|---|
| `https://www.logicodespot.com/` | 200 |
| `https://logicodespot.com/` | 308 → www |
| `https://logic-codespot-com.vercel.app/` | 308 → www |
| `/sitemap.xml` · `/robots.txt` | 200 |

## Adaptación al stack (vs mega-prompt Next)

- Feed Instagram: Vercel Function `api/instagram.js` (server-only token) + fetch cliente a `/api/instagram`.
- Validación: mismo patrón manual que `facilito.js` (sin instalar zod — PARADA de deps).
- Caché 30 min: `Cache-Control` / `s-maxage=1800` en la function.
