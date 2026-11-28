# Taxonomía

## Dominios (una skill por dominio y repositorio)

| Dominio | Skill sugerida | Qué cubre | Fuentes de términos |
|---|---|---|---|
| Seguridad y acceso | `seguridad-api-<repo>` | autorización por objeto y por función, datos de confianza, topes de consumo, configuración que falla abierta, secretos | OWASP API Security Top 10 (2023), OWASP Top 10 (2021), CWE, principios de diseño seguro (Saltzer y Schroeder) |
| Modelo de datos | `modelado-bd-<repo>` | estados como enum, datos derivados, copias de otra entidad, integridad, invariantes con doble defensa, auditoría | normalización, restricciones `CHECK`/FK, ADR del repo |
| Consultas y rendimiento | `consultas-sql-<repo>` | búsquedas que no usan índice, listados sin rango ni cursor, trabajo externo dentro de la transacción, límites silenciosos | patrones de acceso a datos, guías del motor |
| Concurrencia e idempotencia | `concurrencia-<repo>` | carreras, compare-and-set, candados, reintentos, `Idempotency-Key` | control de concurrencia optimista y pesimista |
| Integraciones y resiliencia | `integraciones-<repo>` | contratos con otros sistemas, reintentos, cola de mensajes fallidos (DLQ), timeouts, circuit breaker | patrones de integración empresarial, contract testing |
| Contrato web/API | `contrato-web-api-<repo>` | constantes duplicadas, cambios que rompen al cliente, migración en pasos (A/B/C) | versionado de API, expand-contract |
| Arquitectura y capas | `arquitectura-<repo>` | lógica fuera de su capa, dependencias prohibidas, reimplementar lo común | arquitectura hexagonal, DDD, SOLID |
| Frontend y experiencia | `ui-<repo>` | componentes gigantes, accesibilidad, reglas de pantalla | WCAG 2.2, guías del `DESIGN.md` |
| Pruebas y gobernanza | `gobernanza-<repo>` | puertas que se saltan, decisiones sin aceptar, documentos desalineados, hallazgos sin registrar | estrategia de pruebas, ADR |

## Paradigma

Casi todos los hallazgos son **independientes del paradigma**. Solo se marca un paradigma cuando el
error depende de él:

- **POO:** herencia frágil, estado mutable compartido entre objetos, violaciones de LSP.
- **Funcional:** efectos escondidos en una función que se presenta como pura.
- **Eventos:** pérdida u orden de mensajes, consumidores no idempotentes.

## Etapas del SDLC

| Etapa | Qué pasa con la regla | Quién la usa |
|---|---|---|
| Diseñar | se **decide** (qué recursos son de una sede, qué estado tiene una entidad) | la skill, al escribir el spec |
| Construir | se **aplica** (decorador, patrón, consulta) | la skill, al escribir código; el hook, al guardar |
| Probar | se **verifica** (guardia, prueba de integración) | `npm test` y CI |
| Desplegar | se **revisa** lo que no tiene patrón | `REVIEW.md` en el PR |

## Ejemplo: G01

| Campo | Valor |
|---|---|
| Término técnico | BOLA (Broken Object Level Authorization) / IDOR (Insecure Direct Object Reference) |
| Fuente | OWASP API1:2023 · OWASP A01:2021 Broken Access Control · CWE-639 |
| Familia | control de acceso |
| Paradigma | independiente |
| Naturaleza | error: acceso indebido |
| Dominio | seguridad y acceso |
| Se decide en | Diseñar: qué recursos pertenecen a una sede |
| Se aplica en | Construir: `@AcotadaASede` o filtro en la consulta |
| Se verifica en | Probar: `cobertura-de-sede.spec.ts` + integración (otra sede → 404) · Desplegar: ids en el cuerpo |
| Mecanismo | guardia + skill (+ hook que corre la guardia al guardar un controlador) |
