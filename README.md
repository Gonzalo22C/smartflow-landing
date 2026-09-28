# Fluya

Landing responsive sobre automatización para negocios. HTML, CSS y JavaScript vanilla, sin frameworks, paquetes npm ni compilación. Se conserva la identidad visual: Poppins, naranja de marca, tarjetas y distribución de secciones.

## Archivos

- `index.html`: navegación, hero, tecnologías, beneficios, proceso, formulario y footer.
- `css/style.css`: variables, componentes, estados, animación y responsive.
- `js/script.js`: ajuste del offset de la cabecera, inicialización del formulario y animación de tecnologías, aislados en funciones dentro de una IIFE.
- `assets/images/` y `assets/icons/`: carpetas actualmente vacías. La imagen se carga desde Unsplash, la fuente desde Google Fonts y los iconos son emojis decorativos.

## Vista local

Abre `index.html` en un navegador moderno. Para comprobar el comportamiento servido por HTTP, usa un servidor estático de tu editor. Si tienes Python instalado, también puedes ejecutar desde esta carpeta:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Después abre `http://127.0.0.1:8000`. Esto solo sirve archivos locales; no implementa un backend de contacto. No necesitas instalar dependencias del proyecto. La fuente y la fotografía requieren conexión a Internet; hay una fuente sans-serif de respaldo.

## Formulario: revisión local, sin envío

El botón **Revisar mensaje** comprueba datos únicamente en el navegador. El aviso anterior al formulario y el resultado aclaran que **no se envía ni guarda el mensaje**. No hay conexiones a Google Sheets, n8n, Make ni otro servicio de contacto.

| Campo | Reglas |
| --- | --- |
| Nombre completo | Obligatorio, entre 2 y 100 caracteres; admite nombres con acentos y distintos alfabetos. |
| Correo electrónico | Obligatorio, tipo `email` de HTML, máximo 254 caracteres. No verifica que la dirección exista. |
| Tipo de negocio | Opcional, máximo 120 caracteres. |
| Mensaje | Obligatorio, entre 10 y 2000 caracteres. |

Las restricciones `required`, `type`, `minlength` y `maxlength` están en HTML. JavaScript consulta `validity`, comprueba además los límites y rechaza valores obligatorios compuestos solo por espacios. Los mínimos no cuentan espacios iniciales o finales; los máximos sí. No modifica el texto escrito.

Con JavaScript activo, `noValidate` desactiva las burbujas nativas para mostrar mensajes propios asociados a cada campo. Los errores aparecen al salir del campo o revisar el formulario; se actualizan al corregirlos. Una revisión inválida enfoca el primer error. Una revisión válida conserva el texto y muestra un éxito **de validación**, nunca de envío.

El botón sigue siendo enfocable con `aria-disabled` después de una revisión válida. El manejador impide revisiones duplicadas hasta que se edita algún campo. No hay retrasos, spinners ni solicitudes simuladas. Un fallo inesperado ofrece reintentar sin comunicar un envío exitoso.

Si JavaScript está desactivado o no se inicializa, el `fieldset` permanece deshabilitado y un aviso `noscript` explica la limitación. El envío nativo también está bloqueado por CSP. El código no utiliza cookies ni almacenamiento del navegador para los campos; las funciones propias de autocompletado/restauración del navegador quedan bajo control del usuario.

## Accesibilidad y movimiento

Objetivo: WCAG 2.2 AA. Estas medidas no equivalen a una certificación; falta la revisión manual en navegador y con tecnología de asistencia.

- Landmarks, títulos, secciones identificadas, lista de tecnologías y enlace “Saltar al contenido”.
- Navegación por enlaces nativos y orden de tabulación natural, sin `tabindex` positivos.
- Labels visibles, `autocomplete`, campos obligatorios/opcionales identificados y errores enlazados mediante `aria-describedby` y `aria-invalid`.
- Una sola región `role="status"` (anuncio polite implícito) para el resultado. Los errores individuales no son regiones live.
- Foco visible y espacio para anclas. La cabecera permanece sticky en todos los breakpoints; un ResizeObserver mantiene el scroll-padding según su altura real (con valores CSS de respaldo sin JavaScript). Los controles añaden 8 px para dar espacio al foco, sin duplicar el offset de las secciones.
- Navegación, botones y enlaces del footer con altura mínima de 44 px. El footer enlaza una vez a cada destino útil e incluye “↑ Volver arriba”.
- El hero conserva su altura basada en contenido, sin unidades de viewport. Se eliminó la regla de altura de ventana que alternaba la posición del header.
- Grillas adaptables, ajuste de textos largos, navegación que permite varias filas y textarea redimensionable verticalmente.
- Entrada de tecnologías de 6 px durante 0,8 segundos al verse por primera vez. No se repite, no oculta contenido y funciona como mejora opcional.
- `prefers-reduced-motion: reduce` elimina animaciones, transiciones y desplazamiento suave.

Contrastes calculados con luminancia relativa:

| Uso | Colores | Contraste |
| --- | --- | --- |
| Botón principal | Blanco / `#C8320B` | 5,36:1 |
| Hover del botón | Blanco / `#AB2908` | 6,88:1 |
| Texto gris sobre fondo cálido | `#596170` / `#FFF7F4` | 5,90:1 |
| Error sobre fondo cálido | `#A32116` / `#FFF7F4` | 7,13:1 |
| Éxito de validación | `#166534` / `#F0FDF4` | 6,81:1 |
| Naranja original sobre blanco | `#E7390D` / blanco | 4,21:1; reservado a marca y texto grande |

Referencias: [contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [foco no oculto](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) y [movimiento automático](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).

## Seguridad y conexiones

- Los mensajes se insertan mediante `textContent`, sin interpretar HTML de los campos ni registrar datos en consola.
- CSP limita scripts y estilos propios, permite únicamente las fuentes e imagen externas utilizadas y bloquea conexiones de JavaScript, envíos de formularios, objetos y cambios de URL base.
- La política de referrer limita la información enviada a otros orígenes. Google Fonts y Unsplash siguen siendo recursos externos; no reciben los campos mediante este código.
- Una integración futura requiere validar también en servidor, gestionar límites/abuso y revisar la CSP. Nunca se deben incluir credenciales privadas en el frontend.
- Al desplegar, configurar HTTPS y encabezados del servidor, incluyendo `X-Content-Type-Options: nosniff` y CSP `frame-ancestors`. Este último no funciona dentro de una etiqueta meta.

## Comprobaciones y revisión manual

Comandos disponibles sin instalar dependencias:

```sh
node --check js/script.js
git diff --check
```

Durante esta fase se ejecutaron comprobaciones temporales con Node: referencias HTML y anclas, cálculos de contraste y pruebas de los manejadores reales de JavaScript con un DOM mínimo de prueba. Se cubrieron vacíos, espacios, límites, correo incorrecto, nombres Unicode, campo opcional, foco al error, éxito local, duplicados, edición, reset, fallo inesperado y observador de tecnologías. Estas pruebas no usan un motor de navegador ni reemplazan comprobar su validación nativa. No se añadieron archivos ni dependencias de pruebas al proyecto.

Pendiente de verificar manualmente, porque no hubo navegador disponible en la sesión:

1. Abrir la landing en Chrome/Edge y Firefox; comprobar imagen, tipografía y ausencia de errores en consola.
2. Probar anchos de 320, 375, 768, 992 y 1440 px, orientación horizontal y zoom de 200 % y 400 %. No debe aparecer desplazamiento horizontal ni texto cortado.
3. Recorrer con Tab y Shift+Tab: salto al contenido, navegación, CTAs, campos y footer. Activar enlaces con Enter y el botón con Enter/Espacio; comprobar foco visible y no oculto.
4. Revisar vacío, solo espacios, nombre de un carácter, correo incorrecto y mensaje corto. Corregirlos y confirmar que se eliminan los errores.
5. Introducir datos válidos dejando el negocio vacío. Revisar, repetir rápidamente con clic o Enter, editar y revisar otra vez. Debe anunciar una validación local y conservar los valores.
6. Confirmar en Network que la revisión no genera solicitudes ni navegación; comprobar que los campos no aparecen en la URL.
7. Activar movimiento reducido en el sistema o DevTools: no debe haber animación ni desplazamiento suave. Sin esa preferencia, la franja solo debe animarse una vez al entrar en pantalla.
8. Probar con NVDA o VoiceOver: etiquetas, obligatoriedad, errores asociados y un anuncio del resultado sin mensajes en cada pulsación.
9. Desactivar JavaScript y recargar: contenido y enlaces utilizables, formulario deshabilitado y explicación visible.

## Pendientes fuera de esta fase

- Elegir e implementar el destino real de contacto y sus respuestas de servidor.
- Proporcionar URLs y contenidos reales para empresa, blog, casos de éxito, páginas legales y redes si se incorporan en una fase futura. Se retiraron los bloques “próximamente” del footer.
- Validar visualmente y con lector de pantalla antes de publicar.

No se ha realizado ningún commit en esta fase.
