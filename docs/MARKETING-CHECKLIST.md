# Checklist marketing · Logic Code Spot (manual / fuera de código)

Última actualización código: 2026-12-05 · Rama: `feat/marketing-seo-instagram`

Fuente de verdad en sitio:

| Campo | Valor |
|---|---|
| Sitio | https://www.logicodespot.com/ |
| Instagram | https://www.instagram.com/logicodespot/ (`@logicodespot`) |
| WhatsApp | +1 849-473-7963 · `https://wa.me/18494737963` |

## Google Search Console

- [ ] Propiedad URL-prefix `https://www.logicodespot.com` verificada
- [ ] Enviar sitemap: `https://www.logicodespot.com/sitemap.xml`
- [ ] Inspeccionar URL `/` → Solicitar indexación
- [ ] Confirmar con el tiempo que desaparece “Duplicada: Google ha elegido una versión canónica diferente” (vercel.app)
- [ ] Revisar Coverage / Page indexing semanalmente la primera quincena

## Instagram (perfil)

- [ ] Cuenta profesional
- [ ] Nombre visible con keywords: `Logic Code Spot | Software a medida`
- [ ] Bio link = `https://www.logicodespot.com/`
- [ ] Categoría correcta (Software / Empresa local / etc.)
- [ ] Botón de contacto con WhatsApp `+1 849-473-7963`
- [ ] Publicar con regularidad; subtítulos ES/EN; hashtags relevantes (sin stuffing)
- [ ] Crear Meta App Business + token largo → variable `INSTAGRAM_ACCESS_TOKEN` en Vercel (ver `docs/INSTAGRAM-FEED.md`)
- [ ] Recordatorio renovación token cada 50 días

## Google Business Profile (si aplica)

- [ ] Mismo nombre legal / comercial que el sitio
- [ ] Mismo teléfono y sitio web
- [ ] Sin dirección inventada si no hay local físico público

## Bing Webmaster Tools

- [ ] Importar desde Search Console
- [ ] Confirmar sitemap

## Coherencia omnicanal

- [ ] WhatsApp Business: mismo nombre, foto y enlace al sitio
- [ ] LinkedIn / GitHub / directorios: mismos datos de contacto
- [ ] Evitar cuentas IG antiguas o nombres largos tipo “Logic Code Spot Software Solutions” sin el handle `@logicodespot` visible

## Tras merge a main

- [ ] Verificar Preview → luego Production
- [ ] `curl.exe -I https://logic-codespot-com.vercel.app/` → 308 a www
- [ ] `curl.exe -I https://logicodespot.com/` → 308 a www
- [ ] Rich Results Test (JSON-LD) en la home
- [ ] Lighthouse móvil (LCP &lt; 2.5s, CLS &lt; 0.1)

## Alcance global (propuesta — NO implementado)

Versión EN sugerida:

| Pieza | Esfuerzo |
|---|---|
| Rutas `/en` (Vite SPA + i18n o páginas estáticas) | M–L |
| `hreflang` es/en en `index.html` / plantillas | S |
| Metadatos + JSON-LD por idioma | M |
| Copy Hero/Servicios/Facilito/Footer | M |
| Sitemap con URLs `/en` | S |

Estimación orientativa: 2–4 días de trabajo enfocado + QA. No tocar hasta aprobación explícita.
