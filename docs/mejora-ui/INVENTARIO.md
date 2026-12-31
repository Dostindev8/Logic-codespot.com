# Inventario de no regresión · LCS-WEB

Fecha: 2026-12-31  
Rama: `feat/ui-scroll-motion`  
Stack verificado: React 19 + Vite 8 + Tailwind 4 + Framer Motion + Lenis + GSAP/R3F solo en el intro. Gestor: npm.

El intro no forma parte de esta mejora. Archivos del intro que deben quedar sin diff:

- `src/components/IntroScene/IntroScene.jsx`
- `src/components/IntroScene/IntroScene.css`
- `public/images/planets/*`
- lógica de salto en `src/App.jsx` y `src/utils/runtime.js`

| Sección | Funcionalidad | Archivo | Cómo se prueba |
|---|---|---|---|
| Intro | Escena 3D, Saltar intro, Acceder al Sistema | `IntroScene.jsx` | Abrir `/` sin `lcs_intro_seen`; el diff del intro debe estar vacío |
| Navbar | Anclas, estado activo, menú móvil, Conocer Facilito | `Navbar.jsx`, `MobileSidebar.jsx` | Clic en cada enlace; `aria-current` cambia al hacer scroll |
| Inicio | H1, WhatsApp, Ver servicios | `Hero.jsx` | CTA clicable al cargar; un solo `h1` |
| Stats | Contadores | `Stats.jsx` | La sección sigue visible |
| Servicios | Selector, acordeón móvil, WhatsApp | `Services.jsx` | Clic, teclado y cambio de panel |
| Beneficios | Tarjetas y WhatsApp | `Benefits.jsx` | Enlace WhatsApp con `noopener` |
| Facilito | Conocer Facilito, Elige un plan, e-CF próximamente | `Facilito.jsx`, `content/facilito.js` | Enlaces externos intactos |
| Portafolio | Filtros y proyectos | `Portfolio.jsx` | Filtros y enlaces de proyectos |
| Cotizar | Formulario a WhatsApp | `Testimonials.jsx` | Validación local; no enviar a producción en esta tarea |
| Instagram | Icono y enlace al perfil, sin la sección de feed | `Footer.jsx`, `MobileSidebar.jsx` | El footer y el menú abren `instagram.com/logicodespot` |
| Fundador | Bio, métricas, LinkedIn, WhatsApp | `CTA.jsx` | Ancla `#contacto` |
| Footer | Correo, teléfono, redes, Agendar demo | `Footer.jsx` | `mailto:`, `tel:`, redes, demo |
| WhatsApp flotante | Botón fijo | `WhatsAppButton.jsx` | Visible, `safe-area`, no tapa el menú |
| SEO | Title, OG, canonical | `index.html` | Metadatos sin cambio de URL |
