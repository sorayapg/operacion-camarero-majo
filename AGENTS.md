# Operación Camarero Majo™ · Instrucciones para Codex

Estas instrucciones se aplican exclusivamente al monorepo `operacion-camarero-majo`. La desarrolladora dirige el proyecto, aprueba cada paso y debe poder explicar el código en una defensa individual. Responde en español, con explicaciones breves y concretas.

## Antes de actuar

1. Lee [Contexto del proyecto](docs/contexto-proyecto.md), [Requisitos](docs/requisitos.md) y [Decisiones técnicas](docs/decisiones-tecnicas.md). Si falta una fuente necesaria, señala qué conclusión queda pendiente. No busques documentos privados fuera del repositorio.
2. Identifica la tarea solicitada, su alcance autorizado y las restricciones que le afectan. Distingue lo que existe en el código de lo que solo está diseñado. Si el código, los documentos y el encargo discrepan, explica la diferencia y pide una decisión antes de cambiar la parte afectada.
3. Trabaja paso a paso. Indica qué propones, por qué, qué archivos tocarías y cómo comprobarías el resultado. Ejecuta solo el paso expresamente autorizado. Espera confirmación para pasar al siguiente. Una pregunta, una idea o una tarea en la checklist no autorizan cambios.

## Primera sesión y permisos

**Primera sesión de comprobación en modo de solo lectura.** Lee los cuatro archivos y responde a la consulta. No escribas archivos, instales paquetes, ejecutes scripts, inicies servidores ni cambies Git. Indica qué fuentes locales has leído, qué funciona ya, qué sigue en diseño y qué dudas impiden implementar. La desarrolladora debe validar tu interpretación antes de autorizar funcionalidades.

- La preparación del contexto y la inicialización del frontend no autorizan T02, el backend ni lógica de negocio. La aprobación de una tecnología tampoco autoriza instalarla.
- Para encargos posteriores, respeta la tarea y los archivos acordados. Si necesitas modificar el alcance, la arquitectura, una dependencia, un contrato de API, un esquema o una regla pendiente, explica el impacto y espera aprobación.
- Conserva los README, la estructura del monorepo y el trabajo previo. No reviertas cambios ajenos ni regeneres el proyecto. Si encuentras trabajo local que se solapa con el encargo, detente y avisa.
- No modifiques otros repositorios, el perfil de GitHub, la configuración global de Git, NVM ni las instrucciones globales de Codex. No publiques, despliegues ni ejecutes operaciones de escritura en Git sin autorización para esa operación. Un commit local y un push son decisiones separadas.

## Al implementar un cambio autorizado

- Mantén el cliente en `frontend/`, la API en `backend/` y la documentación técnica publicable en `docs/`. Usa JavaScript. El cliente solo accede a los datos mediante la API REST. Las reglas de negocio y los permisos se verifican en el servidor.
- Haz cambios pequeños. Prefiere nombres claros y comentarios que expliquen decisiones difíciles. Conserva los archivos de bloqueo de dependencias y evita cambios de formato ajenos al encargo.
- Trata el repositorio como público. Usa datos ficticios. Excluye credenciales, tokens, archivos de entorno con secretos, datos personales, rutas locales identificativas, capturas privadas y documentación académica sin permiso de publicación. No pidas secretos por chat. Si detectas uno, avisa sin reproducirlo.
- Comprueba solo lo afectado. Usa los comandos documentados en [Decisiones técnicas](docs/decisiones-tecnicas.md) cuando corresponda. No inventes scripts ni resultados. Repite una prueba si el cambio puede invalidar su resultado anterior.
- Documenta el cambio en los archivos autorizados. Si afecta a requisitos, UML, memoria o manuales fuera del encargo, indica qué debe actualizarse y por qué. No edites las fuentes privadas ni dupliques el seguimiento.

## Qué entregar para revisión

Incluye solo los apartados pertinentes. Si la consulta es de lectura, indica las fuentes consultadas y las dudas detectadas.

1. **Cambio y motivo.** Identifica la tarea y el requisito u objetivo afectado. Explica los archivos modificados, el recorrido de los datos y la alternativa considerada.
2. **Pruebas.** Para cada prueba indica entorno, comando o acción, datos ficticios, resultado esperado, resultado observado y evidencia breve. Distingue superada, fallida y no ejecutada. Si falló, explica la causa conocida, la corrección y el resultado tras repetirla.
3. **Defensa.** Señala una decisión que la desarrolladora deba poder justificar y explica qué ocurriría si se omitiera.
4. **Cierre.** Resume las limitaciones, la documentación afectada y el punto exacto de reanudación. Si procede, propone un mensaje de commit descriptivo. La validación y el avance de tarea corresponden a la desarrolladora.
