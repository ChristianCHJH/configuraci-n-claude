# Taxonomía

## Cuatro skills de reglas

Claude elige una skill por su descripción. Con cuatro áreas claras acierta; con una por tema se
pisan y elige mal; con una sola gigante carga todo siempre. Cada skill guarda hasta unas quince
reglas; si crece más, se parte por el momento en que se usa.

La regla va al área **donde se escribe el código que la cumple**.

| Skill | Prefijo | Qué cubre | Fuentes de términos |
|---|---|---|---|
| `reglas-ui` | `R-UI` | pantallas: avisos, carga, validación, controles, espacio, celular, scroll, regreso, datos repetidos, red | Nielsen, WCAG 2.2, rendimiento web |
| `reglas-backend` | `R-BACK` | endpoints y casos de uso: contrato y errores, validación en el servidor, transacciones, concurrencia e idempotencia, integraciones (reintentos, timeouts, contratos), capas | OWASP ASVS, patrones de integración, control de concurrencia, arquitectura hexagonal, DDD, SOLID |
| `reglas-bd` | `R-BD` | modelo y consultas: tablas, restricciones, índices, migraciones, consultas con rango, trabajo dentro de la transacción | normalización, restricciones `CHECK`/FK, guías del motor |
| `reglas-seguridad` | `R-SEG` | acceso y secretos: autorización por objeto y por función, datos de confianza, topes de consumo, configuración que falla abierta, secretos | OWASP API Security Top 10 (2023), OWASP Top 10 (2021), CWE, principios de diseño seguro (Saltzer y Schroeder) |

Hoy existe `reglas-ui`. Las otras tres se crean con su primera regla aprobada.

## Lo que no va a una skill de reglas

| Qué es | Dónde va |
|---|---|
| Forma de trabajar en una etapa (cómo se planifica, se prototipa, se prueba) | la skill de la fase: `spiderman-sdlc-<fase>`, o `spiderman-sdlc` si cruza fases |
| Gobernanza: puertas, commits, PR, `SISTEMA.md`, hallazgos sin registrar | `spiderman-sdlc` y el CI del repositorio |
| Decisión de un proyecto: motor, nombres, formato de respuesta, tipos | `CLAUDE.md` o ADR del repositorio |
| Cómo se cumple una regla en un repositorio concreto | `reglas-<área>/references/<repo>.md` |

## Fuentes de candidatas

Entran una por una, con el porqué y la aprobación de Christian. Mientras tanto no se aplican ni
bloquean.

- Gaps de Alberto (artefacto «Gaps de Alberto»).
- unimar-core y el criterio de Alberto (los revisa `spiderman-auditor-unimar`).
- Sugerencias de `spiderman-experto-ux`.
- «Candidatas a regla» que anotan el probador y el verificador.
- Comentarios de revisión de PR y bugs que se repiten.

## Paradigma

Casi todos los hallazgos son **independientes del paradigma**. Solo se marca un paradigma cuando el
error depende de él:

- **POO:** herencia frágil, estado mutable compartido entre objetos, violaciones de LSP.
- **Funcional:** efectos escondidos en una función que se presenta como pura.
- **Eventos:** pérdida u orden de mensajes, consumidores no idempotentes.

## Etapas del SDLC

| Etapa | Qué pasa con la regla | Quién la usa |
|---|---|---|
| Diseñar | se **decide** (qué recursos son de una sede, qué lista puede crecer) | el planificador y el prototipador; el spec cita la regla por número |
| Construir | se **aplica** (patrón, componente, consulta) | la skill de reglas, al escribir código; el hook, al guardar |
| Probar | se **verifica** (prueba, guardia, revisión en pantalla) | probador, verificador, `npm test` y CI, citando el número |
| Desplegar | se **revisa** lo que no tiene patrón | `REVIEW.md` en el PR |

## Ejemplo de ficha: G01 (candidata, sin aprobar)

| Campo | Valor |
|---|---|
| Término técnico | BOLA (Broken Object Level Authorization) / IDOR (Insecure Direct Object Reference) |
| Fuente | OWASP API1:2023 · OWASP A01:2021 Broken Access Control · CWE-639 |
| Tipo | regla |
| Naturaleza | error: acceso indebido |
| Área | seguridad |
| Se decide en | Diseñar: qué recursos pertenecen a una sede |
| Se aplica en | Construir: la forma del repositorio (en unimar_tms, `@AcotadaASede` o filtro en la consulta) |
| Se verifica en | Probar: guardia de cobertura + integración (otra sede → 404) · Desplegar: ids en el cuerpo |
| Mecanismo | guardia + skill (+ hook que corre la guardia al guardar un controlador) |

**Por qué importa:** un despachador de Paita cambia el número en la dirección y abre, o cambia, una
cita de Callao. Es error, no buena práctica: es un acceso indebido.
