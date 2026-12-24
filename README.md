# One Sky Peru (Clinica-Peruano-Suiza-ONG)

Web institucional bilingüe para revisión. No procesa pagos ni guarda datos personales. Identidad y datos legales pendientes de validación. No incluir datos personales o documentos internos en este repositorio público.

## Estructura

Sitio estático, sin compilación. Cada página existe en español (`pagina.html`) y en inglés (`pagina-en.html`); el inicio es `index.html` y `en.html`. Vercel publica `main`.

- `site.css`: todo el diseño. Los colores están al inicio y cada página toma el suyo según `data-route`.
- `kites.js`: las cometas de Inicio, Donar y otras portadas. En Donar, el monto elegido decide cuántas vuelan.
- `site.js`: menú, fotos de respaldo, pausa de animaciones y datos que aparecen al verificarse.
- `manta.svg` y `cola.svg`: franja del pie y colas de las tarjetas.
- `locale.js` y `api/locale.js`: idioma y cookies. En la primera visita decide el país (español en los países de habla hispana, inglés en los demás); después manda lo que elija el visitante.

Para verlo en local: `python3 -m http.server` y abrir `http://localhost:8000`.

## Qué falta para publicar

1. **Cuentas para donaciones:** completar en `donation-config.js` el titular, la cuenta en soles (`PEN`) y la cuenta en dólares (`USD`), y poner `verified: true`. Con las dos, el donante elige la moneda; también puede abrirse solo una. `international` (banco, SWIFT y cuenta) habilita los datos para donar desde el extranjero y `cardUrl`, el pago con tarjeta en la página de un procesador.
2. **Contacto:** completar `contact-config.js` y poner `verified: true`. Aparecen los canales y el formulario, que abre el correo del visitante. Con `whatsapp` aparece también un enlace en el pie de todas las páginas.
3. **Logo y fotos:** el logo lo prepara marketing. Las fotos actuales de niñas y niños son de Wikimedia Commons, con licencia y autor en Transparencia; no muestran beneficiarios. Reemplazarlas por fotos propias con autorización de las familias.
4. **Datos legales:** completar `legal-config.js` y poner `verified: true`. Los datos aparecen en Nosotros y Libro de Reclamaciones. Los directivos se editan en Nosotros.
5. **Libro de Reclamaciones:** habilitar la recepción según `CUMPLIMIENTO-PE.md`. Hoy la hoja es una vista previa.
6. **Buscadores:** quitar `noindex,nofollow` de cada página al aprobar el lanzamiento.
