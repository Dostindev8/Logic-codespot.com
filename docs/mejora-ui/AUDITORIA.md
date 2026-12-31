# Auditoría · mejora UI local

Fecha: 2026-12-31. Evidencia: código local en `feat/ui-scroll-motion` y capturas en `http://127.0.0.1:5173`.

Mobbin MCP requiere un plan de pago. El mensaje recibido fue:

```
Mobbin MCP requires a paid plan. Upgrade at https://mobbin.com/pricing?utm_source=cursor&utm_medium=ai-assistant&utm_source_platform=mcp to continue.
```

La ficha adjunta de Patch solo muestra metadatos (Site, Business/Health, Scroll Effects, Bold). No se describió el sitio de Patch a partir de esa ficha. Los principios aplicados salen de esa etiqueta y de la identidad ya existente de LCS: ritmo entre bloques, titular grande, revelado progresivo y contraste de paneles.

## Hallazgos de las capturas, contrastados con el código local

| ID | Sev | Hallazgo | Evidencia | Causa | Solución |
|---|---|---|---|---|---|
| A1 | P2 | Captura dice “ERP empreserial” | Código local: `ERP empresarial` en `Services.jsx` | La captura no coincide con esta copia local | Conservar la ortografía correcta y cubrirla con test |
| A2 | P2 | Iconos sociales partidos | A 1280 y 375 locales los 5 iconos quedaron en una fila | El `flex-wrap` podía partirlos en anchos intermedios | Rejilla fija de 5 columnas |
| A3 | P2 | Correo en píldora y en icono | Ambos existen; el icono ya tenía `aria-label` | Dos accesos sin agrupación visual | Se conservan ambos; el grupo de iconos se etiqueta “Redes” |
| A4 | P2 | Píldoras de distinto ancho; columnas con vacío | Medido: correo 238 px, teléfono 152 px | Ancho intrínseco del texto | Píldoras al mismo ancho; columnas con padding inferior |
| A5 | P1 | Navbar no marca la sección visible | En local, al ver Servicios y el footer, `aria-current` seguía en Inicio | El spy usaba `requestAnimationFrame` y el cleanup cancelaba el frame sin poner `rafRef` en `null`. Con StrictMode el spy quedaba congelado | Spy sincrónico en `scroll` y limpieza del rAF del navbar ocultable |
| A6 | P2 | Texto del emblema ilegible en tamaño pequeño | `LCS.png` es 444×397; en móvil el wordmark HTML se oculta bajo 400 px | El sello circular no se lee a ~48 px | No se redibuja la marca. El nombre sigue en HTML desde 400 px. No hay SVG oficial en el repo |
| A7 | P1 | Blanco sobre verde WhatsApp | Cálculo: `#ffffff` sobre `#25d366` = 1.98:1 | El verde de acción era demasiado claro | Verde de acción `#166534` → `#14532d` (blanco 7.13:1 sobre `#166534`) |
| A8 | P2 | Botón flotante y safe-area | A 375 el FAB no cruzaba la barra legal en la captura medida | El pie ya reserva padding; faltaba reforzar `safe-area` | Offset con `safe-area-inset` y padding inferior del footer |
| A9 | P1 | Afirmaciones fiscales | Servicios dice “conforme a la DGII”, “Reportes 606, 607 y 608 automáticos” y “NCF Electrónico”. Facilito marca e-CF como próximamente. Hero dice “100% DGII” | No hay evidencia en este repo de que el servicio emita e-CF ni genere 606/607/608 | No se cambió el copy comercial. Decisión del propietario |

## DGII · consulta en vivo 2026-12-31

Fuentes oficiales leídas hoy:

- Noticia DGII del 26/10/2026 y Aviso 17-26: Grandes Locales y Medianos emiten solo e-CF tipo E desde el 1 de noviembre de 2026.
- Noticia DGII del 16/11/2026: no aplicar, por el momento, multas ni bloqueos tras el 15 de noviembre.
- Noticia DGII del 30/11/2026: los nuevos plazos para colmados, pymes y no calificados se anunciarán en el primer trimestre de 2027. No hay una fecha límite nueva publicada.

No se añadieron fechas límite al sitio.

## Otros hallazgos

| ID | Sev | Hallazgo | Solución |
|---|---|---|---|
| A10 | P2 | `.sa` empezaba en `opacity: 0` | Visible por defecto; el ocultado solo ocurre con `html.js` |
| A11 | P3 | “Seguridad garantizada”, “20+ clientes”, “20K+ facturas” | No se inventó ni se borró. Queda para decisión comercial |
| A12 | P3 | Lint y typecheck no existen en `package.json` | Se verificó con `npm test` y `npm run build` |

## Decisiones que necesita el propietario

1. Confirmar si “Sistemas de Facturación” emite e-CF / e-NCF y genera 606, 607 y 608. Si no, hay que reescribir ese copy.
2. Confirmar “100% DGII”, “Seguridad garantizada”, “20+” y “20K+”.
3. Entregar un SVG o PNG de alta resolución del emblema si quiere el texto del sello legible en el navbar móvil.
4. YouTube sigue “por confirmar” (`href: null`). No se inventó un canal.
