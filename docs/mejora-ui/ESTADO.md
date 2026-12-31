# Estado · mejora UI local

Fecha: 2026-12-31  
Rama: `feat/ui-scroll-motion`  
Servidor local: `http://127.0.0.1:5173/`  
No hubo `git push`, merge a `main`, `vercel` ni despliegue.

## 1. Qué teníamos y qué tenemos

| Sección | Antes | Ahora | Estado |
|---|---|---|---|
| Intro | Escena 3D intacta | Diff vacío en `IntroScene` | OK |
| Navbar | Spy congelado en Inicio | `aria-current` cambia a Servicios y a Fundador | OK |
| Inicio | Hero y CTA existentes | Titular por líneas, parallax suave, CTA clicable | OK |
| Servicios | Selector existente; captura ajena decía “ERP empreserial” | Código local ya decía “ERP empresarial”; ilustración propia por servicio; sticky en escritorio | OK |
| Facilito | Enlaces y e-CF próximamente | Entrada visual añadida; enlaces intactos | OK |
| Portafolio | Filtros y escala al hover ya existentes | Sin cambio de enlaces | Parcial |
| Cotizar | Formulario a WhatsApp | Validación local comprobada; no se envió | OK |
| Fundador | Bio y métricas existentes | Visible también con movimiento reducido | OK |
| Footer | Píldoras desiguales; spy incorrecto | Píldoras iguales, redes en una fila, mapa activo al entrar | OK |
| WhatsApp flotante | Verde claro | Verde oscuro y `safe-area` | OK |

## 2. Cambios y archivos

Creados: `src/motion/config.js`, `src/components/motion/*`, `src/components/sections/ServiceIllustration.jsx`, `tests/ui-scroll-motion.test.js`, `docs/mejora-ui/*`, `docs/adr/0001-scroll-motion-local.md`.

Modificados: Navbar, Footer, Hero, Services, Facilito, CTA, InstagramFeed, Testimonials, MobileSidebar, WhatsAppButton, `useScrollAwareNav`, `useScrollAnimation`, `index.css`, `main.jsx`.

No se tocaron datos de contacto, URLs, intro ni copy fiscal.

## 3. Evidencia

- `npm test`: 15/15 pass.
- `npm run build`: exit 0, Vite 8.4.0, 1032 módulos.
- Lint y typecheck: no existen en `package.json`.
- Navegador Chromium local: spy Servicios y Fundador; selector de servicios; menú móvil; validación del formulario vacío sin salir de la página; footer 1280 y 375; ilustraciones visibles.
- Contraste: blanco sobre `#166534` calculado en 7.13:1. Blanco sobre `#25d366` era 1.98:1.
- Píldoras del footer: 260 px y 260 px a 1280; 280 px y 280 px a 375.
- Redes: 1 fila a 375.
- Overflow horizontal: no a 320, 375, 768 y 1774. 1024, 1280, 1536 y 1920 no se midieron uno por uno en esta pasada final.
- `prefers-reduced-motion`: hero, fundador, Instagram y footer en opacity 1; parallax en `none`.
- Lighthouse, axe, Playwright, Firefox y WebKit: NO VERIFICADO. Esas herramientas no están instaladas en el repo.
- Mobbin: el MCP respondió que requiere plan de pago. No se describió el sitio de Patch.

## 4. Intro

`git diff -- src/components/IntroScene` quedó vacío. El arreglo local del intro, guardado en el stash `preserve-intro-dive-uncommitted-2026-12-31`, no se mezcló en esta rama.

## 5. Inventario

Las filas de `INVENTARIO.md` se recorrieron en el navegador local o en el código: anclas, Conocer Facilito, selector, formulario, menú móvil, correo, teléfono, redes, Agendar demo y botón de WhatsApp. El intro se comprobó por diff, no con una grabación cuadro por cuadro en esta verificación final.

## 6. Riesgos y decisiones pendientes

1. Confirmar si Servicios emite e-CF y genera 606, 607 y 608. El copy no se cambió.
2. Confirmar “100% DGII”, “Seguridad garantizada”, “20+” y “20K+”.
3. No hay SVG oficial del emblema. El texto del sello sigue ilegible a tamaño pequeño.
4. YouTube sigue “por confirmar”.
5. DGII, consulta 2026-12-31: no se publicó ninguna fecha límite nueva. Los plazos de pymes se anunciarán en el primer trimestre de 2027.

Confianza: media-alta en lo ejecutado. Baja en métricas de Lighthouse y en navegadores distintos de Chromium.

## 7. Cómo probar y revertir

```
npm test
npm run build
npm run dev
```

Abrir `http://127.0.0.1:5173/`, saltar el intro si aparece, recorrer servicios, footer y el menú móvil.

Revertir esta rama sin tocar `main`:

```
git checkout main
```

El trabajo queda en `feat/ui-scroll-motion` hasta que se apruebe.

## 8. Próximos 3 pasos

1. Decidir el copy fiscal y las cifras comerciales.
2. Entregar un emblema en SVG o alta resolución si el sello debe leerse en el navbar móvil.
3. Correr Lighthouse, axe y Playwright cuando se instalen, y solo entonces decidir si se publica.
