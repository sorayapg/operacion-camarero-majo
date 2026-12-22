# Operación Camarero Majo™ · Requisitos y límites

**Estado a 22 de diciembre de 2026.** Este inventario conserva los identificadores de las fuentes. La validación del catálogo funcional y no funcional corresponde a T02 y sigue pendiente. Ninguna fila autoriza por sí sola el desarrollo.

| Estado | Cómo debe interpretarlo Codex |
| --- | --- |
| Obligatorio | Condición académica que habrá que demostrar en la entrega. |
| Confirmado | Decisión expresa de la desarrolladora. Respetarla dentro del trabajo autorizado. |
| Documentado | Comportamiento previsto en la memoria. Conservarlo como referencia hasta validar el detalle en T02. |
| Pendiente o propuesto | Exponer la duda y esperar una decisión. No fijar valores, pantallas, contratos o esquemas por iniciativa propia. |

La [arquitectura y las tecnologías acordadas](decisiones-tecnicas.md) constituyen la base técnica confirmada. El [contexto](contexto-proyecto.md) delimita la v1.0 y sus exclusiones.

## Obligaciones académicas

Los seis primeros puntos son mínimos imprescindibles. La columna de evidencia indica qué habrá que demostrar, sin presuponer que ya existe.

| ID | Obligación | Evidencia prevista |
| --- | --- | --- |
| A1 | Al menos tres entidades relacionadas con integridad de datos | Esquemas y relaciones comprobadas con datos persistidos. |
| A2 | CRUD completo, incluida consulta filtrada | Alta, búsqueda con filtros, edición y baja lógica de un trabajador con conservación del histórico. |
| A3 | Persistencia real y tratamiento de transacciones y excepciones | Recuperar datos guardados y comprobar la consistencia ante fallos. |
| A4 | Interfaz funcional y ergonómica conectada al backend | Recorrer la interfaz, observar el intercambio con la API y verificar el dato persistido. |
| A5 | Lectura y generación de ficheros estructurados | Importar y exportar datos de prueba, comprobar el contenido y gestionar entradas inválidas. |
| A6 | Historial Git continuado, acceso docente y README raíz | Commits por incremento e instrucciones verificadas de compilación y arranque. |
| A7 | Análisis y diseño coherentes | Requisitos, procesos, UML de casos de uso y clases, esquemas NoSQL, formatos y bocetos. |
| A8 | Memoria de 30 a 90 páginas en DOCX y PDF y manuales | Guía visual de usuario y guía técnica con instalación, inicialización de datos, puertos y variables. |
| A9 | Vídeo individual de 10 a 20 minutos grabado en Microsoft Teams | Compartir el escritorio, explicar la arquitectura con voz propia, demostrar en vivo todos los casos de uso y justificar las decisiones clave del código fuente. |
| A10 | Autoría individual y dominio del código | Poder justificar cada decisión y entregar por Moodle con los permisos requeridos. |

La política de asistencia permite apoyo técnico y exige comprender el código entregado. Mantener la documentación académica y las evidencias privadas fuera de GitHub.

## Alcance funcional documentado

Los códigos **RF01 a RF26** proceden de la auditoría inicial y son provisionales. Los casos **CU01 a CU05** y objetivos **OE01 a OE10** proceden de la memoria. Las comprobaciones que siguen son ejemplos para revisión, aún sin ejecutar.

### CU01 · Consulta y valoración pública

**OE01, OE03, OE04 y OE05.** RF01 acceso por QR común. RF02 uso sin registro. RF03 búsqueda de un trabajador activo por código profesional público. RF04 consulta de perfil. RF05 lectura de opiniones publicadas. RF06 puntuación entera de 1 a 5. RF07 comentario obligatorio con texto. RF08 envío validado.

- Un código inexistente o inactivo permite reintentar la búsqueda y no habilita el envío.
- Los valores `1` y `5` son válidos. Rechazar `0`, `6`, decimales como `2.5` y la ausencia de puntuación. También se rechazan un comentario vacío o compuesto solo por espacios.
- Si falla el registro, la interfaz no debe confirmar el envío. Si se guarda, la opinión queda pendiente de moderación.

### CU02 · Área del trabajador

**OE01 y OE06.** RF09 autenticación. RF10 acceso al área privada. RF11 consulta de valoraciones propias publicadas. RF12 estadísticas personales. RF13 consulta de reconocimientos e insignias.

- Cuenta inactiva o credenciales incorrectas impiden entrar. El trabajador no puede modificar opiniones ni consultar el panel privado de otro.
- Total y media se calculan sobre opiniones publicadas. Si no existen, informar de que aún no hay estadísticas de valoración.

### CU03 · Gestión de trabajadores y cuentas

**OE01, OE02 y OE07.** RF14 acceso autenticado de administración. RF15 gestión de perfiles y cuentas, con alta, consulta, filtrado y modificación. RF16 código profesional único. RF17 baja lógica con histórico.

- Rechazar un código profesional ya asignado. Al desactivar el perfil, conservar las valoraciones previas e impedir nuevos envíos.
- Distinguir la cuenta de acceso del perfil profesional. La desactivación de una cuenta y la baja de un perfil tienen efectos distintos.

### CU04 · Moderación

**OE05 y OE07.** RF18 revisión administrativa de valoraciones. RF25 gestión de los estados `pendiente`, `publicada` y `oculta`.

- Solo las publicadas aparecen en consultas públicas. Ocultar contenido inapropiado y preservar las críticas respetuosas sin alterar su texto.
- Si falla una actualización, conservar el estado anterior e informar del fallo.

### CU05 · Estadísticas y ficheros

**OE07 y OE09.** RF19 estadísticas generales. RF20 filtros por trabajador o periodo. RF21 importación. RF22 exportación.

- Comprobar filtros con datos ficticios conocidos. Restringir el intercambio a administración, informar de datos inválidos y contrastar el resultado con el esquema aprobado.
- La memoria contempla CSV y JSON. El intercambio es obligatorio. Quedan por definir los datos, formatos por operación y reglas de error.

### Reglas transversales

**OE01, OE05, OE06, OE08 y OE10.** RF23 permisos por rol comprobados en el backend. RF24 concesión automática de insignias activas sin duplicarlas. RF26 protección básica frente a envíos abusivos.

La API REST y la persistencia sustentan los cinco recorridos. Las pruebas deben cubrir también el acceso directo a la API sin el permiso necesario. No basta con ocultar acciones en la interfaz.

## Requisitos no funcionales por formalizar

La auditoría recoge estas áreas. En T02 habrá que acordar indicadores, criterios medibles y evidencias para cada objetivo. No se asignan aquí identificadores RNF definitivos.

| Área | Qué comprobar cuando se autorice |
| --- | --- |
| Usabilidad, adaptación y accesibilidad | Móvil y escritorio, lectura, teclado, foco, contraste, etiquetas y mensajes comprensibles. |
| Seguridad y privacidad | Control por rol y recurso, exposición mínima de datos y ausencia de secretos en el cliente y los registros. |
| Integridad y validación | Referencias válidas, unicidad, histórico y rechazo en el servidor de solicitudes inválidas. |
| Fiabilidad | Errores de comunicación y persistencia sin falsas confirmaciones ni cambios parciales indebidos. |
| Mantenibilidad, calidad y trazabilidad | Responsabilidades separadas, pruebas unitarias, funcionales y de integración y vínculo entre cambio, prueba y documentación. |

## Decisiones que requieren validación

| Cuestión | Límite para la implementación |
| --- | --- |
| Primer incremento | El recorrido desde un perfil activo hasta la publicación moderada es una propuesta. La prioridad posterior de paneles e insignias no los elimina de v1.0. |
| Ventana de 48 horas y enlaces temporales | Antecedente de diseño. Su aplicación en v1.0 está pendiente. No imponer caducidad, generar enlaces temporales ni sustituir el QR común. |
| Duplicados y abuso | La protección básica está prevista. Falta definir qué cuenta como duplicado, datos mínimos, plazo, límite y prueba. No asumir identificación por IP, dispositivo o cuenta de cliente. |
| Perfil público e histórico | Usar el código profesional y minimizar la exposición. Faltan campos visibles, condiciones de retirada y conservación. Un código no garantiza anonimato absoluto. |
| Insignias | El número de valoraciones publicadas es la base prevista. Los umbrales de ejemplo no son reglas aprobadas. |
| Ficheros | Faltan esquemas, permisos detallados, tratamiento de duplicados, errores parciales y datos admisibles. |

## Trazabilidad de las revisiones

Al revisar un cambio autorizado, enlazar tarea, objetivo, requisito aplicable, criterio y evidencia. Por ejemplo, **T07 · OE05 · RF07 provisional · CU01** se podría comprobar enviando un comentario de espacios y verificando que no se guarde ninguna valoración. El ejemplo no acredita una prueba ejecutada.

Las correcciones de referencia piden explicar el seguimiento incremental (F1), comparar tecnologías y versiones (F2), medir objetivos y priorizar el alcance (F3), precisar el modelo y los ficheros (F4), mejorar la legibilidad de diagramas (F5) y revisar numeración, índices, portada y erratas (F6). Los ajustes editoriales se realizan en los documentos privados correspondientes.

Fuentes de esta síntesis · Enunciado §§ 2–6, memoria inicial §§ 2.2–2.3 y 4.1–4.5, auditoría §§ 6–9, revisión docente y Dirección y Seguimiento v0.3 §§ 3, 5–7 y 11–12. Véanse las [instrucciones de trabajo](../AGENTS.md).
