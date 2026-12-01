# AUDIT SEO · Seguridad · Rendimiento — logicodespot.com

**Fecha:** 2026-12-01  
**Rama:** `fix/seo-security-indexacion`  
**Modo:** FASE 1 — solo lectura (hallazgos medidos en repo + evidencia previa GSC)  
**Stack verificado:** React 19.2 + Vite 8.0 · SPA · npm · deploy Vercel (`logic-codespot-com`)  
**ISO 25010:** Compatibility / Security / Performance Efficiency / Maintainability  
**NIST SSDF:** PW (proteger software) · RV (revisar)

---

## A. Plataforma y hosts

| Ítem | Evidencia | Severidad |
|------|-----------|-----------|
| Framework | `package.json` scripts `vite` / deps `vite@^8`, `react@^19` — **no** Next.js | Info |
| Host canónico deseado | `https://logicodespot.com` (`index.html:39` canonical) | — |
| Duplicación multi-host | GSC 30-nov-2026: canónica elegida = `logic-codespot-com.vercel.app`; `www` responde 200 sin redirect | **Crítico** |
| Redirects host | `vercel.json:5-8` solo `/factp` → `#facilito` — **faltan** redirects `www` y `.vercel.app` | **Crítico** |
| SPA rewrite | `vercel.json:9-11` → `/index.html` | Info |
| SITE_URL único | No existe constante única; URLs hardcodeadas en `index.html`, `robots.txt`, `sitemap.xml` | **Alto** |

---

## B. SEO técnico

| Ítem | Archivo:línea | Severidad | Corrección |
|------|---------------|-----------|------------|
| `og:title` ≠ `<title>` | `index.html:11` vs `:21` / `:32` | **Alto** | Alinear title/OG/Twitter |
| `meta keywords` | `index.html:13` | Bajo | Eliminar (ruido) |
| Canonical sin slash trailing | `index.html:39` `https://logicodespot.com` | Medio | Usar `https://logicodespot.com/` coherente con sitemap |
| Sitemap existe | `public/sitemap.xml` | — | GSC no lo detectó: reenviar + consolidar host |
| robots.txt | `public/robots.txt` Allow `/` + Sitemap | — | Añadir `Host:` opcional; no bloquear CSS/JS |
| JSON-LD | `index.html:57-108` Organization + SoftwareApplication + WebSite | Medio | Añadir GitHub; `inLanguage`; escapar `<`; no inventar ratings |
| Instagram sameAs | `index.html:86` + `constants.js:10` → `lcs.dominican` | Medio | Confirmar oficial vs `logicodespot` (handoff) |
| GitHub sameAs | Ausente; `site.js:70` `github: null` | Medio | `https://github.com/Dostindev8` si se confirma |
| Facilito URL | `facilito.js` → `facilitord-web.vercel.app` | Info | Producto externo — no es duplicado del marketing site |
| **SPA / HTML inicial** | Contenido de secciones solo tras JS (`#root` vacío en `index.html:112`) | **Alto** | Mitigar con meta+JSON-LD fuertes; prerender = futuro |
| H1 | Depende de Hero en cliente | Medio | Verificar un solo H1 en Hero |
| Founder BG cortado | `CTA.jsx:437-445` usa `FOUNDER.photo` (retrato vertical) como cover | **Alto** | Fondo = `founder-desk.jpg`; retrato solo en avatar |

---

## C. Seguridad

| Ítem | Evidencia | Severidad |
|------|-----------|-----------|
| Headers | `vercel.json:38-80` + `public/_headers` — HSTS (con **preload**), CSP enforce, XFO DENY, nosniff, Referrer, Permissions, COOP, CORP | Medio (preload irreversible) |
| CSP | `script-src 'self' 'unsafe-inline'` — sin nonce; fonts Google OK | Medio |
| X-Powered-By | Vite/estático — N/A Next | Info |
| Formularios / API | No hay API de contacto en repo (WhatsApp externo) | Info — documentar |
| Secretos en working tree | `.gitignore` cubre `.env*`; sin `.env` en disco | — |
| Secretos historial | Escaneo patrones `sk_`, `AKIA`, `ghp_`, `mongodb+srv`, `BEGIN PRIVATE KEY` — sin hits en tree | — |
| `dangerouslySetInnerHTML` | No en src (JSON-LD estático en index.html) | Info |
| `target=_blank` | Mayoría con `rel=noopener noreferrer` | Bajo — re-verificar FactP/Navbar |
| `npm audit --omit=dev` | **1 critical:** `cross-spawn` 7.0.0–7.0.6 (GHSA-ghv9-86vm-4v8m) | **Alto** |
| Dependabot | `.github/dependabot.yml` existe | OK |
| security.txt | Ausente | Medio |
| Source maps prod | Vite default: no publica maps en dist típico — verificar build | Bajo |

---

## D. Rendimiento y a11y

| Ítem | Nota | Severidad |
|------|------|-----------|
| Bundle | R3F/Three/GSAP en deps — intro lazy (verificar App) | Medio |
| Founder LCP | Retrato grande como BG cover + lazy — mal uso de asset | Alto UX |
| Fuentes | Google Fonts `display=swap` en `index.html:54` | OK |
| Imágenes | WebP en varios assets; founder jpg sin WebP | Medio |
| prefers-reduced-motion | Presente en CTA holo tilt | OK |

---

## Tabla priorizada (orden de remediación)

| # | Acción | Fase |
|---|--------|------|
| 1 | Redirects 301/308 `www` + `logic-codespot-com.vercel.app` → `https://logicodespot.com/$1` | 2 |
| 2 | `SITE_URL` único + metadatos alineados; quitar keywords | 2–3 |
| 3 | robots/sitemap coherentes + reenvío GSC (humano) | 4 |
| 4 | JSON-LD limpio + GitHub | 5 |
| 5 | Founder: fondo desk nítido + avatar sin corte | Visual (pedido Dostin) |
| 6 | Headers: documentar preload; COOP; security.txt; npm audit fix | 6–7 |
| 7 | Build/lint/audit + curl prod | 11–12 |

---

## Antes / después (Fases 2–11 aplicadas en código)

| Métrica | Antes (2026-12-01) | Después |
|---------|-------------------|---------|
| Canónica GSC | vercel.app (duplicada) → luego loop apex↔www | `www` 200 + canónica www (2026-12-01 tarde) |
| Hosts www / vercel.app | 200 duplicado / loop | apex 308→www 200; loop roto (PR #10) |
| title = og:title = twitter:title | No | Sí (index.html) |
| meta keywords | Presente | Eliminado |
| `npm audit` critical | 1 (`cross-spawn`) | **0** tras `npm audit fix` |
| Founder BG | Retrato vertical cropeado | `founder-desk.jpg` nítido + avatar con `object-position: center 18%` |
| Build | — | `npm run build` + `npm test` + `npm run verify` OK (2026-12-01) |
| Lighthouse móvil LCP/CLS | No medido este turno | Pendiente PageSpeed post-deploy |

---

## Incidente indexación (2026-12-01 PM)

Causa raíz de “no aparece en Google”: **bucle 308** `logicodespot.com` ↔ `www` (Vercel Primary=www + vercel.json www→apex). `site:logicodespot.com` = 0 hits. Loop roto; canónica alineada a `https://www.logicodespot.com`.

## Bloqueadores 🔒 (fuera de código)

1. GSC: propiedad URL-prefix `https://www.logicodespot.com` · enviar sitemap · Solicitar indexación (días–semanas)  
2. Opcional brand: en Vercel Domains, Edit apex → Connect to Production (dejar de redirigir a www) si se quiere canónica sin www  
3. Revisar avisos “DNS Change Recommended” en Vercel vs IONOS  
4. Correo definitivo para `security.txt`  
5. Bio IG → `https://www.logicodespot.com`
