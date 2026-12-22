# Operación Camarero Majo™ · Contexto del proyecto

Aplicación web de un único establecimiento hostelero. El cliente puede reconocer la atención de quien le ha atendido sin abrir una cuenta. El establecimiento modera las opiniones antes de hacerlas públicas. El profesional dispone de un espacio privado para consultar sus resultados.

## Punto de partida · 22 de diciembre de 2026

| Área | Estado y evidencia |
| --- | --- |
| Organización | Fase 0 cerrada. T01 y T13 validadas. Monorepo público y rama principal `main`. |
| Frontend | Inicialización técnica verificada en [ddabcc6](https://github.com/sorayapg/operacion-camarero-majo/commit/ddabcc6). La tarjeta de prueba acredita el arranque y los estilos. |
| Análisis | T02 pendiente de autorización. Faltan la validación del catálogo, los indicadores de los objetivos y la delimitación del primer incremento. |
| Tecnología | T03 en curso. Se adelantó la preparación técnica del cliente. Quedan por revisar la justificación comparativa y el registro completo del entorno. |
| Backend y datos | Arquitectura prevista. En el commit de referencia todavía no hay API operativa, persistencia, autenticación ni casos de uso implementados. |
| Asistencia local | Documentación de contexto para revisión. El siguiente paso es comprobar su interpretación en una sesión de solo lectura. |

La versión `0.1.0` del paquete cliente identifica el arranque técnico. La **v1.0** describe el producto previsto. El primer incremento es una propuesta para comprobar un recorrido completo. Su alcance definitivo requiere aprobación y no sustituye los mínimos de entrega.

## Recorrido previsto

1. **Cliente.** Escanea el QR común del local y busca por el código profesional público y único. Si el perfil está activo, consulta las valoraciones publicadas y envía una puntuación de 1 a 5 estrellas con comentario obligatorio.
2. **Administración.** Gestiona cuentas y perfiles, revisa las valoraciones pendientes y decide su publicación u ocultación. Una crítica respetuosa puede publicarse aunque la puntuación sea baja.
3. **Trabajador.** Con una cuenta activa vinculada, consulta sus propias valoraciones publicadas, estadísticas e insignias. No edita opiniones de clientes. El perfil profesional puede recibir valoraciones aun sin cuenta de acceso.

**Ejemplo de diseño.** Un envío válido para el código ficticio `DEMO` queda pendiente. La confirmación de recepción no lo hace visible. Si administración lo publica, pasa a la consulta pública y al cálculo de la media. Si permanece oculto, no contribuye a esa media. El código de ejemplo no determina el formato definitivo.

## Límites de la v1.0

Quedan fuera la gestión de varios locales, los perfiles portables entre empresas, la gestión de mesas, los QR individuales por mesa y la asignación a turnos. También quedan fuera las respuestas públicas del personal, el TPV, pagos y propinas, la aplicación nativa, el análisis mediante IA, las notificaciones automáticas, la verificación avanzada de consumiciones y las integraciones con plataformas externas.

## Cómo se organiza el trabajo

- La desarrolladora toma las decisiones, revisa las pruebas y valida cada avance. ChatGPT apoya la dirección, planificación, revisión académica y seguimiento. Codex en VS Code ayuda con implementación, depuración, pruebas y documentación técnica dentro del encargo autorizado.
- GitHub conserva el historial. La checklist maestra recoge el seguimiento y la validación. El calendario maestro es la referencia de disponibilidad. Ambos se gestionan fuera del repositorio. Codex devuelve evidencias para su registro.
- Se trabaja por incrementos. La propuesta Kanban distingue pendiente, lista, en curso, en revisión y validada. Una prueba superada respalda una comprobación concreta. El cierre de una tarea exige revisar todos sus criterios.

## Cómo interpretar las fuentes

El enunciado fija los mínimos. La memoria inicial describe los objetivos, el alcance y los casos de uso. Las correcciones docentes identifican mejoras. La auditoría aporta un inventario provisional. Dirección y Seguimiento v0.3 organiza tareas y decisiones. Los acuerdos técnicos posteriores actualizan aspectos concretos, como la incorporación de Tailwind CSS.

Estos cuatro archivos sintetizan la información técnica autorizada. Las fuentes académicas y los registros internos se conservan fuera del repositorio. Si falta un detalle, pide a la desarrolladora una aclaración del punto concreto. No presupongas acceso a chats, documentos privados o sesiones anteriores.

Consulta [las reglas de trabajo](../AGENTS.md), [el alcance y las cuestiones pendientes](requisitos.md) y [las decisiones y versiones](decisiones-tecnicas.md).
