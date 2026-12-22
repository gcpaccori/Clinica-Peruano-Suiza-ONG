# One Sky Peru (Clinica-Peruano-Suiza-ONG)

Web institucional bilingüe para revisión. No procesa pagos ni guarda datos personales. Identidad y datos legales pendientes de validación. No incluir datos personales o documentos internos en este repositorio público.

## Estructura

Sitio estático, sin compilación. Cada página existe en español (`pagina.html`) y en inglés (`pagina-en.html`); el inicio es `index.html` y `en.html`. Vercel publica `main`.

- `pages.css`: diseño común de las páginas interiores. Se carga al final.
- `studio.css`, `journey.css`, `goals.css`, `transfer.css`: portada, movimiento, ODS y donación.
- `locale.js` y `api/locale.js`: idioma y cookies.

Para verlo en local: `python3 -m http.server` y abrir `http://localhost:8000`.

## Qué falta para publicar

La lista completa está en `DATOS-PENDIENTES.md`.

1. **Cuenta para donaciones:** completar `donation-config.js` y poner `verified: true`. Aparecen el titular, el banco y el CCI. `international` (SWIFT y cuenta) habilita los datos para donar desde el extranjero y `cardUrl`, el pago con tarjeta en la página de un procesador.
2. **Contacto:** completar `contact-config.js` y poner `verified: true`. Aparecen los canales y el formulario, que abre el correo del visitante. Con `whatsapp` aparece también un enlace en el pie de todas las páginas.
3. **Logo y fotos:** el logo lo prepara marketing. Las fotos deben ser reales.
4. **Datos legales:** completar `legal-config.js` y poner `verified: true`. Se llenan los datos en Nosotros y Libro de Reclamaciones. Los directivos se editan en Nosotros.
5. **Libro de Reclamaciones:** habilitar la recepción según `CUMPLIMIENTO-PE.md`. Hoy la hoja es una vista previa.
6. **Buscadores:** quitar `noindex,nofollow` de cada página al aprobar el lanzamiento.
