# ADR 0001 · Movimiento por scroll en la web local

- Fecha: 2026-12-31
- Estado: aceptado en la rama local `feat/ui-scroll-motion`

## Contexto

La web ya usa Framer Motion, Lenis y, solo en el intro, GSAP y Three.js. El pedido pide movimiento ligado al scroll sin tocar el intro y sin añadir otra librería de scroll.

## Decisión

Reutilizar Framer Motion y Lenis. Añadir primitivas propias (`Reveal`, `Stagger`, `Parallax`, `ScrollProgress`) sin GSAP nuevo ni otra librería `motion`. El spy del navbar deja de depender de un `requestAnimationFrame` que StrictMode podía dejar cancelado.

## Consecuencias

El intro no se modifica. `prefers-reduced-motion` desactiva parallax y flotación. El contenido permanece visible si el observer no llega a armarse.
