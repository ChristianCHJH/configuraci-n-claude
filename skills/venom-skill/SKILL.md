---
name: venom-skill
description: >
  Convierte hallazgos en reglas que no se vuelven a romper. Toma un hallazgo (un punto de los gaps,
  un comentario de revisión, un bug que se repite o una buena práctica), lo nombra con su término
  técnico y su fuente (OWASP, CWE, principios de diseño seguro, SOLID, DDD…), lo clasifica por
  dominio, etapa del SDLC y mecanismo (skill, guardia, hook, revisión de PR, ya cubierto o no es
  código), busca si ya existe una skill de ese dominio y propone sumarlo ahí o crear una nueva.
  Pregunta cuando no está claro si amerita, y no escribe nada sin aprobación. También ordena las
  skills que ya existen: dice a qué dominio y etapa pertenece cada una y cuáles se solapan. Úsala
  cuando el usuario diga "clasifica este gap", "¿esto amerita skill?", "convierte esto en regla",
  "súmalo a la skill de seguridad", "revisa mis skills", "curador de skills", "venom", "venom skill", "fusiona esto en una skill"
  o invoque /venom-skill, opcionalmente con un código de gap (G01), un enlace o una ruta.
---

# Venom Skill

Un hallazgo que solo se corrige vuelve a aparecer en el siguiente desarrollo. Esta skill lo
convierte en una regla que Claude aplica sola la próxima vez, y decide si además hace falta algo
que lo impida (guardia o hook).

Lee antes el `CLAUDE.md` del repositorio: manda sobre esta skill. La taxonomía (dominios, fuentes,
etapas) está en [references/taxonomia.md](references/taxonomia.md) y el formato de una regla en
[references/plantilla-regla.md](references/plantilla-regla.md).

## Reglas duras

1. **Un hallazgo a la vez**, y Christian aprueba cada clasificación antes de escribir.
2. **Nada sin evidencia.** Antes de clasificar, comprueba en el código que el hallazgo sigue siendo
   cierto (`archivo:línea`). Si ya se corrigió, dilo y pregunta si igual se vuelve regla.
3. **El término técnico tiene fuente.** OWASP, CWE, un principio con nombre, un ADR. Si no hay un
   término reconocido, dilo así; no inventes siglas.
4. **Una skill por dominio, no por hallazgo.** Lo nuevo se suma a la skill del dominio si existe.
   Una skill nueva solo cuando el dominio no tiene ninguna.
5. **Dónde vive cada cosa.** La skill de dominio de un repositorio va en su
   `.claude/skills/<dominio>-<repo>/`, porque las reglas dependen de su código (decoradores,
   tablas, rutas). Lo que sirve igual para cualquier repositorio se marca como «candidato al plugin».
6. **No construyes guardias ni hooks aquí.** Si el mecanismo es guardia o hook, lo dejas propuesto
   con su forma; se construye con `spiderman-sdlc` como cualquier cambio de código.
7. **Git:** nada de commit ni push sin confirmación (lo exige el `CLAUDE.md`).

## Paso 1 — Entender el hallazgo

Lee lo que trae Christian: el punto de los gaps (si es un enlace `claude.ai/artifact/...`, léelo
con la herramienta Artifact), el comentario o el bug. Resume en tres líneas: qué pasa, en qué
escenario y con qué evidencia.

## Paso 2 — Clasificar

Devuelve esta ficha y nada más:

| Campo | Valor |
|---|---|
| Término técnico | nombre reconocido + sinónimos (p. ej. BOLA / IDOR) |
| Fuente | OWASP, CWE, principio, ADR |
| Familia | de la taxonomía (p. ej. control de acceso) |
| Paradigma | casi siempre «independiente»; solo si es propio de POO, funcional o eventos |
| Naturaleza | **error** (fallo real: dato equivocado, acceso indebido, caída) o **práctica** (cuesta mantener) |
| Dominio | uno de la taxonomía |
| Se decide en | etapa donde se toma el criterio (casi siempre Diseñar) |
| Se aplica en | etapa donde se escribe (casi siempre Construir) |
| Se verifica en | Probar (guardia, prueba) y/o Desplegar (revisión de PR) |
| Mecanismo | skill · guardia · hook · revisión · ya cubierto · no es código |

Cómo elegir el mecanismo:

- **Se detecta mirando el código** (patrón, regex, AST) → **guardia** en `npm test` y CI. Si
  conviene enterarse al guardar el archivo, además un **hook** que la corra.
- **Requiere criterio** → **skill** del dominio, y una línea en `REVIEW.md` para la revisión del PR.
- **Pasa una sola vez** (una decisión) → no es skill: va a un ADR o a `DECISIONS.md`.
- **Es configuración** (GitHub, servidor) → «no es código».
- **Ya lo evita algo** → «ya cubierto», con qué y dónde.

## Paso 3 — ¿Amerita?

Amerita una regla si se cumplen las tres:

1. **Puede repetirse** en un desarrollo futuro (no fue un accidente de un solo archivo).
2. **No lo cubre ya** una guardia, el lint o una skill existente.
3. **Hay una forma concreta de cumplirlo** en este repositorio (un decorador, un patrón, un
   comando).

Si falla alguna, recomienda no crearla y di cuál falló. Si no está claro, pregunta con tu opción
recomendada y por qué. Una pregunta a la vez.

## Paso 4 — Ubicar

1. Lista las skills del repositorio (`.claude/skills/*/SKILL.md`) y las personales
   (`~/.claude/skills/*/SKILL.md`). Lee solo el frontmatter.
2. Si existe la skill del dominio, propone la regla nueva dentro de ella, con su número siguiente
   (`R-SEG-02`). Si una regla existente ya dice lo mismo, propone ampliarla, no duplicarla.
3. Si no existe, propone crearla: `<dominio>-<repo>` (p. ej. `seguridad-api-tms`), con un
   `description` que nombre **las dos etapas** en que debe activarse: «al escribir el spec o el
   plan» y «al escribir o revisar código que…».

## Paso 5 — Escribir (con aprobación)

1. Muestra la regla completa con la [plantilla](references/plantilla-regla.md) y espera el «sí».
2. Escríbela en la skill. Si la skill es nueva, crea su `SKILL.md` con frontmatter, una sección
   «Cuándo se aplica» y la regla.
3. Anota el hallazgo en el registro del repositorio, `.claude/skills/registro-de-hallazgos.md`:
   `código | término | dominio | mecanismo | dónde quedó | fecha`. Así se retoma en otra sesión.
4. Si el mecanismo incluye guardia o hook, deja al final de la regla «Pendiente: guardia …» y
   pregunta si se abre un intent para construirla.

## Modo «revisa mis skills»

Sin un hallazgo, ordena lo que ya existe:

1. Lista cada skill (repositorio y personales) con su dominio, la etapa en que entra y si es del
   proyecto o personal. **Ordénalas por el SDLC**: Planificar, Diseñar, Construir, Probar,
   Desplegar, Mantener, una sección por etapa y en ese orden. Cada skill va en la etapa donde entra
   primero; si cruza a otras, dilo en la fila («también en Construir»). Una etapa sin skills se
   muestra igual, marcada como hueco. Lo que no pertenece al SDLC del proyecto va al final, agrupado
   por familia en una sola línea cada una.
2. Marca solapes (dos skills que dicen lo mismo), huecos (dominios sin skill) y skills que nadie
   activa (su `description` no nombra el momento en que deberían entrar).
3. Devuelve una tabla y una recomendación corta por fila. No cambias nada sin aprobación.

## Cómo hablarle a Christian

- Español, frases cortas. Primero la ficha, después el detalle.
- El hallazgo se cuenta desde la pantalla o la operación («un despachador de Paita ve…»), no desde
  el símbolo.
- Al preguntar, da las opciones, la que recomiendas y por qué.
