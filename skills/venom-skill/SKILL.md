---
name: venom-skill
description: >
  Convierte hallazgos e ideas en reglas o skills que no se vuelven a romper. Toma un hallazgo (un
  punto de los gaps, un comentario de revisión, un bug que se repite, una buena práctica, una regla
  de un estándar como unimar-core) o una idea de Christian sobre cómo trabajar, lo nombra con su
  término técnico y su fuente (OWASP, CWE, Nielsen, WCAG, SOLID, DDD…), explica en palabras simples
  por qué importa y si es error o buena práctica, y solo con la aprobación de Christian lo escribe:
  una regla va a su skill de reglas (reglas-ui, reglas-backend, reglas-bd, reglas-seguridad), una
  forma de trabajar va a la skill de su fase del SDLC. Cuestiona dónde va, pregunta cuando no está
  claro si amerita y no escribe nada sin aprobación. También ordena las skills que ya existen. Úsala
  cuando el usuario diga "clasifica este gap", "¿esto amerita skill?", "¿esto es una regla?",
  "convierte esto en regla", "tengo una idea para una skill", "súmalo a las reglas", "revisa mis
  skills", "curador de skills", "venom", "venom skill", "fusiona esto en una skill" o invoque
  /venom-skill, opcionalmente con un código de gap (G01), un enlace o una ruta.
---

# Venom Skill

Un hallazgo que solo se corrige vuelve a aparecer en el siguiente desarrollo. Esta skill lo
convierte en una regla que Claude aplica sola la próxima vez, o en una forma de trabajar que una
skill de fase sigue siempre. Y decide si además hace falta algo que lo impida (guardia o hook).

Lee antes el `CLAUDE.md` del repositorio: manda sobre esta skill. La taxonomía (áreas, fuentes,
etapas) está en [references/taxonomia.md](references/taxonomia.md) y el formato de una regla en
[references/plantilla-regla.md](references/plantilla-regla.md).

## Reglas duras

1. **Uno a la vez**, y Christian aprueba cada uno antes de escribir.
2. **Primero el porqué.** Antes de proponer, explicas en palabras simples por qué importa: qué se
   rompe si no se cumple, a quién le pasa (contado desde la pantalla o la operación) y si es
   **error** (falla real: dato equivocado, acceso indebido, caída) o **buena práctica** (cuesta
   mantener). Si es buena práctica, dices también qué cuesta cumplirla. Christian la acepta cuando
   la entiende, no antes. Si no le ve el valor, no entra.
3. **Ningún estándar entra en bloque.** unimar-core, el criterio y los gaps de Alberto, las listas
   de OWASP y lo que reporten un auditor o `spiderman-experto-ux` son **candidatas**: entran una por
   una, con este mismo filtro. Mientras no se aprueban, no se aplican al construir ni bloquean al
   probar.
4. **Nada sin evidencia.** Antes de clasificar un hallazgo, compruebas en el código que sigue siendo
   cierto (`archivo:línea`). Si ya se corrigió, lo dices y preguntas si igual se vuelve regla.
5. **El término técnico tiene fuente.** OWASP, CWE, un principio con nombre, un ADR. Si no hay un
   término reconocido, lo dices así; no inventas siglas.
6. **Una regla vive en un solo lugar: su skill de reglas.** Va a `reglas-<área>` (ver la
   taxonomía), escrita sin nombres de un proyecto. Si en un repositorio se cumple de una forma
   concreta (un decorador, un componente), esa forma va en `references/<repo>.md` de la misma
   skill. Los probadores, verificadores y auditores la citan por su número; nunca traen criterios
   propios. Si encuentras uno que los trae, propón pasarlos a la skill de reglas o borrarlos.
7. **Una forma de trabajar no es una regla.** Una idea sobre cómo debe trabajar Claude («el
   prototipo parte de una copia fiel») va a la skill de la fase que hace ese trabajo
   (`spiderman-sdlc-<fase>`), o al orquestador si cruza fases. Primero cuestionas si va ahí; una
   skill nueva solo si ninguna existente hace ese trabajo.
8. **Una decisión de un proyecto tampoco es una regla.** El motor de base de datos, los nombres,
   el formato de respuesta: van al `CLAUDE.md` o a un ADR del repositorio.
9. **No construyes guardias ni hooks aquí.** Si el mecanismo es guardia o hook, lo dejas propuesto
   con su forma; se construye con `spiderman-sdlc` como cualquier cambio de código.
10. **Git:** en un repositorio de proyecto, nada de commit ni push sin confirmación.

## Paso 1 — Entender

Lee lo que trae Christian: el punto de los gaps (si es un enlace `claude.ai/artifact/...`, léelo
con la herramienta Artifact), el comentario, el bug o la idea. Resume en tres líneas: qué pasa, en
qué escenario y con qué evidencia (o, si es una idea, qué quiere que cambie en la forma de
trabajar).

## Paso 2 — Clasificar

Devuelve esta ficha:

| Campo | Valor |
|---|---|
| Término técnico | nombre reconocido + sinónimos (p. ej. BOLA / IDOR) |
| Fuente | OWASP, CWE, principio, ADR |
| Tipo | **regla** (cómo debe quedar el código o la pantalla) · **forma de trabajar** (cómo se hace una etapa) · **decisión del proyecto** |
| Naturaleza | **error** o **buena práctica** |
| Área | ui · backend · bd · seguridad (si es regla) |
| Se decide en | etapa donde se toma el criterio (casi siempre Diseñar) |
| Se aplica en | etapa donde se escribe (casi siempre Construir) |
| Se verifica en | Probar (probador, verificador, guardia, prueba) y/o Desplegar (revisión de PR) |
| Mecanismo | skill · guardia · hook · revisión · ya cubierto · no es código |

Cómo elegir el mecanismo:

- **Se detecta mirando el código** (patrón, regex, AST) → **guardia** en `npm test` y CI. Si
  conviene enterarse al guardar el archivo, además un **hook** que la corra.
- **Requiere criterio** → **skill** de reglas, y una línea en `REVIEW.md` para la revisión del PR.
- **Pasa una sola vez** (una decisión) → no es skill: va a un ADR o a `DECISIONS.md`.
- **Es configuración** (GitHub, servidor) → «no es código».
- **Ya lo evita algo** → «ya cubierto», con qué y dónde.

## Paso 3 — Por qué importa

Debajo de la ficha, en cinco líneas como máximo y sin jerga:

1. **Qué se rompe** si no se cumple, contado desde la pantalla o la operación («un despachador de
   Paita abre la cita de Callao cambiando el número en la dirección»).
2. **Error o buena práctica.** Si es buena práctica: qué mejora y qué cuesta cumplirla.
3. **Qué pasaría en el sistema hoy** (`archivo:línea` si aplica).

Si viene de un estándar ajeno (unimar-core, Alberto), dilo: «es candidata del estándar X».

## Paso 4 — ¿Amerita?

Amerita si se cumplen las cuatro:

1. **Puede repetirse** en un desarrollo futuro (no fue un accidente de un solo archivo).
2. **No lo cubre ya** una guardia, el lint o una skill existente.
3. **Hay una forma concreta de cumplirlo** (un patrón, un componente, un comando).
4. **Christian la entiende y la acepta** después del paso 3.

Si falla alguna, recomienda no crearla y di cuál falló. Si no está claro, pregunta con tu opción
recomendada y por qué. Una pregunta a la vez.

## Paso 5 — Ubicar

- **Regla** → la skill de su área (`reglas-ui`, `reglas-backend`, `reglas-bd`,
  `reglas-seguridad`). Lee solo su índice. Si una regla existente ya dice lo mismo, propón
  ampliarla, no duplicarla. Si la skill del área no existe todavía, la creas con esta primera
  regla.
- **Forma de trabajar** → la skill de la fase que hace ese trabajo (`spiderman-sdlc-planificador`,
  `-prototipador`, `-probador`…), o el orquestador si cruza fases. Si ninguna hace ese trabajo,
  propón una skill nueva con nombre `spiderman-sdlc-<fase>` o uno descriptivo, y di por qué no
  cabía en otra.
- **Decisión del proyecto** → `CLAUDE.md` o ADR del repositorio.

## Paso 6 — Escribir (con aprobación)

1. Muestra la regla completa con la [plantilla](references/plantilla-regla.md) y espera el «sí».
2. Escríbela en la skill. Si la skill es nueva, crea su `SKILL.md` con frontmatter, el índice y la
   regla. El `description` nombra los momentos en que debe activarse: «al escribir el spec» y «al
   escribir o revisar código que…».
3. Si algún probador, verificador o auditor revisaba eso con su propio criterio, cámbialo para que
   cite la regla por su número.
4. Anota el hallazgo en el registro, `~/.claude/skills/venom-skill/registro.md`:
   `fecha | origen | término | tipo | dónde quedó | aprobado por`. Así se retoma en otra sesión.
5. Si el mecanismo incluye guardia o hook, deja al final de la regla «Pendiente: guardia …» y
   pregunta si se abre un intent para construirla.

## Modo «revisa mis skills»

Sin un hallazgo, ordena lo que ya existe:

1. Lista cada skill (repositorio y personales) con su área, la etapa en que entra y si es del
   proyecto o personal. **Ordénalas por el SDLC**: Planificar, Diseñar, Construir, Probar,
   Desplegar, Mantener, una sección por etapa y en ese orden. Cada skill va en la etapa donde entra
   primero; si cruza a otras, dilo en la fila («también en Construir»). Una etapa sin skills se
   muestra igual, marcada como hueco. Lo que no pertenece al SDLC del proyecto va al final, agrupado
   por familia en una sola línea cada una.
2. Marca solapes (dos skills que dicen lo mismo), huecos (áreas sin skill de reglas), skills que
   nadie activa (su `description` no nombra el momento en que deberían entrar) y **probadores o
   auditores con criterios propios** que no están en una skill de reglas.
3. Devuelve una tabla y una recomendación corta por fila. No cambias nada sin aprobación.

## Cómo hablarle a Christian

- Español, frases cortas. Primero la ficha y el porqué, después el detalle.
- El hallazgo se cuenta desde la pantalla o la operación, no desde el símbolo.
- Al preguntar, da las opciones, la que recomiendas y por qué.
