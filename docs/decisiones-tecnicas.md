# Operación Camarero Majo™ · Decisiones técnicas

**Referencia técnica del 22 de diciembre de 2026.** Las tecnologías indicadas como acordadas orientan el trabajo. Se han verificado el arranque, la presentación y la compilación del frontend. Las comparaciones sirven de base para revisar T03 y no sustituyen su validación.

## Qué está decidido y qué queda abierto

| ID | Estado | Criterio para Codex |
| --- | --- | --- |
| D01 | Acordada, cliente inicializado | JavaScript, React, Vite y Tailwind CSS. API REST en JavaScript con Node.js y Express, mediante HTTP y JSON. |
| D02 | Tecnología acordada, diseño por revisar | MongoDB y Mongoose. Referencias entre colecciones como estrategia principal. Concretar integridad e índices en T04. |
| D03 | Acordada, pendiente de implementar | JWT para autenticación, bcrypt para el hash de contraseñas, permisos por rol en el servidor y secretos en variables de entorno. |
| D04 | Parcialmente documentada | Entorno local y paquetes del cliente registrados abajo. Faltan la edición y versión exacta de Windows, las versiones futuras del backend y la herramienta de pruebas automatizadas. |
| D05 | Abierta | Ejecución inicial local. Docker y alojamiento por decidir. Firebase queda fuera de esta etapa. |
| D06 | Abierta | Límite de envíos, definición de duplicados y esquemas de intercambio por fichero pendientes. Consultar [Requisitos](requisitos.md). |
| D07 | Aprobada | Monorepo público con cliente, servidor y documentación separados. Conservar su estructura y los README. |
| D08 | Aprobada | Checklist maestra para el seguimiento y calendario maestro para la disponibilidad. Ambos son externos al repositorio. |

Tailwind CSS se incorporó por decisión posterior a la primera memoria. Al revisar su apartado de presentación, explicar la necesidad de adaptación móvil, la elección del plugin y el coste de mantener clases en JSX.

## Entorno del cliente comprobado

| Elemento | Versión local observada |
| --- | --- |
| NVM para Windows | 1.1.12 |
| Node.js / npm | 22.23.3 / 10.9.9 |
| Git para Windows / VS Code | 2.46.0.windows.1 / 1.150.0 |
| Paquete privado de npm `operacion-camarero-majo-frontend` | 0.1.0, módulos ES |
| `react` y `react-dom` | 19.3.1 |
| `vite` / `@vitejs/plugin-react` | 8.4.5 / 6.3.1 |
| `tailwindcss` y `@tailwindcss/vite` | 4.3.5 |

Son versiones del entorno de referencia, no una orden de actualización. El campo `private` del paquete evita su publicación accidental en npm. El repositorio de GitHub es público. Revisar los rangos de `frontend/package.json` y las resoluciones de `frontend/package-lock.json` si la copia local difiere.

## Ejecución y evidencia del frontend

Estos comandos se ejecutan desde `frontend/` cuando la tarea lo requiere. Durante la primera revisión de contexto basta con leerlos.

| Acción | Comando | Resultado que se busca |
| --- | --- | --- |
| Instalar en una copia limpia con archivo de bloqueo | `npm ci` | Reproducir las dependencias registradas. El comando reemplaza la carpeta local de dependencias si existe. |
| Desarrollar | `npm run dev` | Vite muestra la URL local del cliente. |
| Compilar | `npm run build` | Regenerar `dist/` a partir de las fuentes. |
| Revisar la compilación | `npm run preview` | Servir localmente la última compilación. Tras editar las fuentes, volver a compilar antes de revisar el resultado. |

**Evidencia de [ddabcc6](https://github.com/sorayapg/operacion-camarero-majo/commit/ddabcc6).** Se comprobó el cliente de prueba en escritorio y en vistas simuladas de 800 × 800 y 390 × 844 px. Se corrigió el error 404 del icono con `frontend/public/favicon.svg` y un enlace a `/favicon.svg` en `frontend/index.html`. La compilación posterior transformó 16 módulos en 227 ms. La vista previa mostró el icono sin el error anterior. Git excluyó `dist/` y `node_modules/`.

La prueba verifica el arranque, la compilación y la presentación inicial. No acredita un despliegue, instalación limpia, pruebas automatizadas, integración con la API ni cobertura de los casos de uso. No se presupone que existan scripts de prueba, análisis estático o arranque del servidor.

## Arquitectura y motivos de elección

### Cliente web

`index.html` aporta el elemento raíz. `src/main.jsx` monta React e importa `src/index.css`. `src/App.jsx` contiene la pantalla de prueba. `vite.config.js` integra los plugins de React y Tailwind.

Una página con JavaScript y DOM manual bastaría para la tarjeta inicial. Para formularios, filtros y paneles que comparten estados de carga, error y resultados, React permite separar componentes y controlar qué datos necesita cada vista. El coste es mantener el estado coherente entre componentes. Vite reúne desarrollo, compilación y previsualización con los mismos puntos de entrada.

El QR hace prioritaria la lectura en móvil. Tailwind permite aplicar los estilos base en pantallas pequeñas y ajustar la presentación al ampliar el ancho. Las hojas CSS por componente reducirían las clases en JSX, pero exigirían acordar por separado las escalas comunes de espaciado y tipografía. Si se repiten conjuntos de utilidades, agruparlos en componentes con una responsabilidad clara.

### API prevista

El navegador enviará peticiones HTTP con JSON a Express. Solo el backend accederá a MongoDB. Las rutas seleccionarán el controlador, el controlador traducirá la petición y la respuesta, los servicios aplicarán las reglas de negocio y los modelos de Mongoose definirán los datos y su acceso. El middleware cubrirá autenticación, permisos, validación de peticiones y gestión de errores.

Usar directamente el módulo HTTP de Node.js exigiría resolver manualmente más detalles de enrutamiento y tratamiento común de peticiones. Express ofrece rutas y middleware. A cambio, el proyecto debe delimitar sus capas para evitar que un controlador mezcle reglas, acceso a datos y respuestas HTTP.

Las operaciones privadas deberán comprobar la validez del token, el rol y el acceso al recurso concreto. La contraseña se verificará contra su hash. La clave de firma y la cadena de conexión pertenecen al servidor. Las variables `VITE_*` pueden llegar al navegador. No guardar secretos en ellas.

### Persistencia prevista

Las opiniones crecen con el uso y se consultan por profesional, estado y periodo. Guardarlas como documentos separados permite moderar una opinión o filtrar por fechas sin mantener una lista creciente dentro de cada trabajador. Los datos que se leen y modifican juntos, como puntuación y comentario, permanecen en la misma valoración.

| Colección prevista | Identidad y vínculos del diseño inicial |
| --- | --- |
| Usuarios | `_id` identifica la cuenta. Correo único, hash, rol y estado de acceso. |
| Trabajadores | `_id` interno y `codigoProfesional` público único. `usuarioId` referencia opcional a Usuarios. `insigniasObtenidas` contiene referencias a Insignias. |
| Valoraciones | `_id` propio. `trabajadorId` referencia obligatoria a Trabajadores. La moderación afecta a cada opinión. |
| Insignias | `_id` identifica una definición reutilizable. El criterio concreto requiere validación. |

PostgreSQL también encajaría en este dominio. Sus claves foráneas facilitarían que la base de datos impidiera referencias inexistentes. Con MongoDB y Mongoose se mantienen documentos próximos a los datos que maneja JavaScript, pero una referencia por identificador no garantiza por sí sola la integridad. El servicio tendrá que comprobar que el trabajador existe y está activo al aceptar una valoración. La unicidad exige índices y tratamiento de conflictos. La opción `unique` de Mongoose no sustituye esa gestión.

En T04 habrá que justificar las relaciones en el diagrama, completar el ejemplo JSON con datos ficticios y modelar la protección frente al abuso y el intercambio por ficheros. No crear colecciones ni contratos definitivos para cubrir una decisión abierta.

## Verificación y referencias

DevTools sirve para inspeccionar la interfaz. Postman y MongoDB Compass están previstos para comprobar la API y los datos. Jest y Supertest figuran como posibilidades. La selección de herramientas automatizadas sigue abierta.

- [React y composición de componentes](https://react.dev/learn/thinking-in-react) · [Tailwind CSS con Vite](https://tailwindcss.com/docs/installation/using-vite)
- [Instalación reproducible con npm](https://docs.npmjs.com/cli/v10/commands/npm-ci/) · [Previsualización local con Vite](https://vite.dev/guide/static-deploy.html)
- [Recursos estáticos de Vite](https://vite.dev/guide/assets.html) · [Variables de entorno del cliente](https://vite.dev/guide/env-and-mode)
- [Middleware de Express](https://expressjs.com/en/guide/using-middleware.html) · [Referencias en MongoDB](https://www.mongodb.com/docs/manual/data-modeling/referencing/)
- [Validación en Mongoose](https://mongoosejs.com/docs/validation.html) · [Restricciones en PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html)

Base de proyecto · Memoria §§ 3–4, observaciones F2 y F4, auditoría §§ 8–9, Dirección y Seguimiento v0.3 §§ 4 y 12 y decisiones técnicas posteriores. Volver al [contexto](contexto-proyecto.md) o a las [instrucciones](../AGENTS.md).
