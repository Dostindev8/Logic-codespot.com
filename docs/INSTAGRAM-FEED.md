# Instagram Feed · Logic Code Spot

**API oficial:** Instagram API with Instagram Login → `graph.instagram.com`  
**No usar:** Basic Display API (retirada) · scraping · proxies no oficiales.

## Qué hace el sitio

1. La function serverless `api/instagram.js` (solo servidor) llama:
   - `GET https://graph.instagram.com/v21.0/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=6`
2. Valida cada ítem (schema manual, sin exponer el token).
3. El cliente (`InstagramFeed.jsx`) pide `/api/instagram` y renderiza hasta 6 posts.
4. Si falta token, falla la API o hay rate limit: la sección muestra CTA estático a `@logicodespot` sin romper la página.

Caché CDN: `s-maxage=1800` (30 minutos).

## Crear token (Meta · App tipo Business)

1. Cuenta Instagram **profesional** (@logicodespot).
2. [Meta for Developers](https://developers.facebook.com/) → Create App → **Business**.
3. Añadir producto **Instagram** → *API setup with Instagram business login*.
4. Permiso mínimo: `instagram_business_basic`.
5. Generar token de larga duración (App Dashboard → Generate token) junto a la cuenta.
6. En Vercel → Project → Settings → Environment Variables:
   - Name: `INSTAGRAM_ACCESS_TOKEN`
   - Value: *(pegar solo en el panel; nunca en chat ni en git)*
   - Environments: Production + Preview
7. Redeploy Preview/Production.

Documentación: [Get started with Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/get-started)

## Renovar token (~cada 50 días; caduca ~60)

El token largo se renueva **solo si** tiene ≥24 h de edad y aún no expiró.

CMD (Windows) — reemplaza `TOKEN_ACTUAL` localmente; no lo pegues en tickets:

```bat
curl.exe -s "https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=TOKEN_ACTUAL"
```

Respuesta esperada: JSON con `access_token`, `token_type`, `expires_in`.  
Copia el nuevo token a Vercel → `INSTAGRAM_ACCESS_TOKEN` → Redeploy.

**Recordatorio calendario:** cada 50 días. No hay renovación automática en este repo (HITL).

## Probar local

1. `vercel env pull` (o exporta la variable en el entorno de `vercel dev`).
2. `npx vercel dev` (las functions `/api/*` no corren en `vite` puro).
3. Sin token: abre el sitio con `npm run dev` — la sección debe mostrar el fallback CTA.

## Seguridad

- Nunca `VITE_INSTAGRAM_*`.
- Logs de error sin token.
- Captions = texto plano; cero `dangerouslySetInnerHTML`.
- CSP permite solo CDN Instagram/Meta en `img-src`.
