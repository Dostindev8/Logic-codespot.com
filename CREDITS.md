# Créditos de imagen y cartografía

Las texturas del planeta y el contorno de República Dominicana se guardan en este repositorio. No hay hotlinks a servidores externos en tiempo de ejecución.

## NASA Earth Observatory

- **Blue Marble: Next Generation** (diciembre 2004, topografía y batimetría). Superficie diurna y recorte regional del Caribe.
  - Crédito: NASA Earth Observatory.
  - Fuente consultada el 2026-12-31: https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/
  - Condición publicada en esa página: quien use o republique Blue Marble: Next Generation debe acreditar “NASA Earth Observatory”.
- **Black Marble 2016**. Luces nocturnas.
  - Crédito: NASA Earth Observatory image by Joshua Stevens, using Suomi NPP VIIRS data from Miguel Román, NASA’s Goddard Space Flight Center.
  - Fuente consultada el 2026-12-31: https://www.nasa.gov/image-article/black-marble-our-planet-brilliant-darkness/

Uso en esta web: simulación gráfica informativa del planeta. El uso no implica respaldo de NASA a Logic Code Spot ni a sus servicios. Guía de medios consultada el 2026-12-31: https://www.nasa.gov/nasa-brand-center/images-and-media/ y https://science.nasa.gov/earth/faq/

Archivos derivados: `public/images/planets/earth_day_*.jpg`, `earth_night_*.jpg`, `earth_specular_*.jpg`, `earth_caribbean_4k.jpg`.

KTX2 no se generó: el codificador `toktx` no está instalado en este entorno. Se conservan JPEG locales.

## Natural Earth

- Contorno de República Dominicana: Natural Earth 1:50m Admin 0 Countries.
- Términos consultados el 2026-12-31: https://www.naturalearthdata.com/about/terms-of-use/
- Los datos vectoriales y raster de Natural Earth están en dominio público. El crédito no es obligatorio. Cita opcional: Made with Natural Earth.

Archivo derivado: `src/components/layout/drOutline.js`.

## Nubes y relieve previos

`earth_clouds_1024.png` y `earth_normal_2048.jpg` ya formaban parte del sitio antes de esta mejora y se siguen usando como capa de nubes y, en el caso del relieve, como archivo conservado.
