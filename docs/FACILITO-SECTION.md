# Sección de Facilito

El contenido visible de la sección está centralizado en `src/content/facilito.js`.
Actualiza ese objeto para cambiar el copy, las etiquetas, los estados de las
funciones, el texto de los botones, sus enlaces o el texto alternativo. Los
enlaces externos se abren en una pestaña nueva y conservan sus parámetros de
seguimiento.

## Imágenes

Los formatos optimizados están en `public/images/facilito/`:

- `facilito-hero.webp`: captura del sitio para las tarjetas del portafolio y la vista previa enlazable.
- `facilito-phone.avif`: formato preferido.
- `facilito-phone.webp`: fallback y vista de inventario/facturación en el portafolio.
- `facilito-og.webp`: imagen Open Graph/Twitter de 1200 × 630.

La galería de proyectos combina este enlace al sitio público con recorridos de
video locales; la vista previa de Facilito no se presenta como un video.

Para reemplazar la vista móvil, conserva el formato vertical, las dimensiones
declaradas en `FACILITO_CONTENT.image` y revisa que no aparezcan datos reales
de clientes. Mantén cada imagen por debajo de 120 KB y elimina metadatos EXIF.

## Funciones y enlaces

Cada elemento de `features` usa `state: 'activo'` o `state: 'proximamente'`.
No publiques fechas ni afirmaciones fiscales no confirmadas. El número de
WhatsApp se obtiene de `src/config/constants.js`; no lo dupliques aquí.

## Verificación y reversión

Ejecuta `npm test` y `npm run build` después de editar. Para revertir esta
sección, vuelve a montar el componente anterior en `src/App.jsx` y restaura
los metadatos/enlaces de la versión previa. No borres los recursos anteriores:
podrían seguir siendo usados por clientes existentes.
