# Datos pendientes

La web muestra "Por completar" en cada dato que debe entregar la organización. No usar valores de ejemplo: pueden parecer reales. Este repositorio es público, así que aquí solo van datos aprobados para publicarse.

| Dato | Dónde se carga | Dónde se ve |
| --- | --- | --- |
| Titular, banco, moneda y CCI (20 dígitos) | `donation-config.js` | Donar |
| SWIFT, número de cuenta y dirección del banco | `donation-config.js`, `international` | Donar |
| Enlace del procesador de pago con tarjeta | `donation-config.js`, `cardUrl` | Donar |
| WhatsApp, teléfono, correo, dirección y horario | `contact-config.js` | Contacto, Participa y pie de página |
| Razón social, RUC (11 dígitos), partida registral, domicilio y representante legal | `legal-config.js` | Nosotros y Libro de Reclamaciones |
| Logo | Encabezado de cada página y `favicon.svg` | Todo el sitio |
| Fotos de Prevenir, Capacitar e Intervenir, con permiso de uso | `prevencion.webp`, `educacion.webp` y la foto de Emergencias | Inicio, Programas y ODS |
| Directivos y equipo | `nosotros.html` | Nosotros y Transparencia |
| Población empadronada y convenios: definición y zonas, sin datos personales | `emergencias.html` | Intervenir y preguntas frecuentes |
| Presupuesto, metas y criterios de asignación aprobados | `transparencia.html` | Transparencia y programas |
| Responsable y canal del Libro de Reclamaciones | `CUMPLIMIENTO-PE.md` | Libro de Reclamaciones |

Cada archivo de configuración tiene `verified: false`. Cambiarlo a `true` solo después de comprobar los datos.
