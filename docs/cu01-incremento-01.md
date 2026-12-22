# CU01 · Consulta y valoración de un profesional

**Primer incremento del frontend · 22 de diciembre de 2026**

La revisión manual del recorrido de cliente fue satisfactoria. La interfaz permite buscar un perfil sin registro, consultar opiniones y probar una valoración con datos ficticios. El envío es simulado. La aplicación avisa de que la opinión no se guarda ni se publica.

## Qué puede hacer el cliente

1. Abrir la pantalla que representa la llegada desde el QR común del establecimiento.
2. Introducir un código profesional. Con `DEMO` se muestran dos opiniones publicadas de ejemplo. Con `NUEVO` se muestra un perfil que aún no tiene opiniones.
3. Elegir de una a cinco estrellas, escribir un comentario y pulsar **Simular envío**.
4. Leer la confirmación de la simulación y pulsar **Volver al inicio** para hacer otra búsqueda.

La consulta por código permite ensayar el recorrido sin introducir datos personales. En la demostración, el código profesional identifica al perfil en pantalla. Los campos públicos definitivos de RF04 quedan pendientes de decisión.

## Alcance respecto a los requisitos

| Requisitos | Comportamiento de la demo | Pendiente para la integración |
| --- | --- | --- |
| RF01 y RF02 | Entrada pública sin registro que representa el acceso desde el QR. | Comprobar el acceso mediante el QR real del establecimiento. |
| RF03 a RF05 | Búsqueda por código, perfil activo, opiniones ficticias y estado sin opiniones. | Consultar la API y verificar que solo devuelve los campos públicos acordados y las opiniones publicadas. |
| RF06 y RF07 | La interfaz solicita una puntuación de 1 a 5 y un comentario con texto. | Validar también en el servidor los límites, los valores enteros y los comentarios vacíos o compuestos solo por espacios. |
| RF08 | El envío simulado explica que una valoración quedaría pendiente de moderación. | Registrar la valoración, confirmar solo tras el guardado y gestionar los fallos sin mostrar una confirmación errónea. |

Referencia del proyecto en `docs/requisitos.md`, apartado CU01. La interfaz está desarrollada con React, JavaScript, Vite y Tailwind CSS. La demostración permite revisar el recorrido antes de integrar la API. La validación en el navegador proporciona información inmediata al cliente. El servidor deberá comprobar cada solicitud antes de aceptarla.

## Revisión manual

Se revisó la aplicación en Chrome en el entorno local de desarrollo, en escritorio y con la vista móvil emulada a **390 × 844 px**. Los resultados recogen la revisión manual y las capturas de la demostración. Las capturas se conservan fuera del repositorio público.

| Acción y datos de prueba | Resultado esperado | Resultado observado |
| --- | --- | --- |
| Buscar `DEMO`. | Abrir el perfil y mostrar sus opiniones publicadas. | Aparecieron el código, dos opiniones y el formulario. |
| Buscar `NUEVO`. | Permitir valorar aunque no haya opiniones previas. | Se mostraron el aviso de que aún no hay valoraciones y el formulario. |
| Buscar `INACTIVO` y luego un código desconocido. | Impedir el acceso al perfil y permitir otra búsqueda. | La pantalla de búsqueda mostró un aviso específico en cada caso. |
| Escribir un comentario e intentar enviar sin elegir estrellas. | Solicitar una puntuación. | El formulario mostró «Selecciona de 1 a 5 estrellas». |
| Seleccionar cinco estrellas y dejar vacío el comentario. | Bloquear el envío y solicitar texto. | En la vista móvil apareció «Escribe un comentario con texto». El formulario siguió abierto. |
| Completar los campos, simular el envío y volver al inicio. | Aclarar el alcance de la simulación y permitir una nueva consulta. | La confirmación indicó que la valoración no se guarda ni se publica. Se pudo volver a la búsqueda. |
| Recorrer inicio, perfil y formulario a 390 × 844 px. | Poder consultar el perfil y utilizar los controles. | La revisión fue satisfactoria. Hubo que desplazarse para llegar al final del formulario. |

Estas comprobaciones cubren la interfaz de demostración. Quedan pendientes las pruebas de integración, persistencia, moderación y tratamiento de errores del servidor.

## Mejora móvil pendiente

El diseño visual es provisional. En una revisión posterior se ajustará la distribución vertical del perfil y del formulario para facilitar el acceso a la acción de valorar y reducir el desplazamiento innecesario. Se conservarán la legibilidad, las etiquetas, los mensajes de error, el foco visible y el manejo por teclado. Se repetirá la prueba a 390 × 844 px y con texto ampliado.

Este ajuste queda fuera del primer incremento. La prioridad es completar el funcionamiento del recorrido e integrar el frontend con el backend.
