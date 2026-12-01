---
name: skills-sdlc-estructura
description: "Skills del SDLC (2026-11-28): orquestador spiderman-sdlc + fases (planificador, prototipador, probador), reglas centralizadas en reglas-<área>, venom-skill con criterio de aprobación; pendientes y artefactos"
metadata:
  node_type: memory
  type: project
  originSessionId: c127b88e-f61d-43c1-99dd-02e8422867b2
  modified: 2026-11-28T05:30:37.124Z
---

Estado al 2026-11-28 (todo en `~/.claude/skills`, subido a main del repo de configuración):

- `spiderman-sdlc` = **orquestador**. Fases: `spiderman-sdlc-planificador` (1-2), `spiderman-sdlc-prototipador` (Diseñar: copia fiel y solo el cambio; algo nuevo dentro → propuestas A impeccable / B ui-ux-pro-max; pantalla nueva → 3 alternativas, una por necesidad; absorbió y reemplazó a `prototype`; DESIGN.md primero con /impeccable document), `spiderman-sdlc-probador` (6). El spec cita por número las reglas que aplican. Intent abierto hasta fusionar el PR; puerta de `SISTEMA.md` antes del PR.
- **Reglas centralizadas:** una regla vive solo en su skill de reglas; construir la aplica y los probadores la citan por número, sin criterios propios. Plan de 4 skills: `reglas-ui` (existe: R-UI-01…10; 05–10 vienen del verificador), `reglas-backend` (R-BACK), `reglas-bd` (R-BD), `reglas-seguridad` (R-SEG); las tres últimas se crean con su primera regla aprobada. Forma por repositorio en `reglas-<área>/references/<repo>.md`. Proceso → orquestador; decisiones del proyecto → CLAUDE.md/ADR.
- `spiderman-verificador-pantallas` y `spiderman-sdlc-probador` ya citan R-UI-xx; lo que encuentren fuera de las reglas lo anotan como «Candidata a regla».
- `venom-skill`: primero explica por qué importa (qué se rompe, error o buena práctica, qué cuesta) y solo con el «sí» de Christian escribe. **Ningún estándar entra en bloque**: unimar-core, gaps y criterio de Alberto, experto-ux = candidatas. Registro en `venom-skill/registro.md`.
- Renombres previos: `christian-commit` → `spiderman-commit`; borradas `caveman-commit` y `spiderman-tonto`.

**Pendiente:**
0b. **23 observaciones del intent 0026** (filtros y columnas) pasadas por Venom en https://claude.ai/artifact/NEpuoqXkRtKazeDBHT2UdF (2026-12-01): 12 amplían reglas-ui, 4 crean R-UI-11 a 13, 3 crean reglas-seguridad/backend/bd, 2 son del TMS (anexo), 2 en duda. Leer decisiones con `ArtifactData list` de `decisiones` (ids obs-N); escribir solo las «Acepto». Choque: la 1 reemplaza R-UI-10.2.
0. **`reglas-codigo` (5.ª skill de reglas, Clean Code/SOLID/patrones/POO/funcional/eventos):** Christian revisa 55 reglas en el artefacto https://claude.ai/artifact/96toafNT8iifn2j7uJD2Te (2026-11-29) y marca Acepto/Dudas/No. Leer sus decisiones con `ArtifactData list` de la colección `decisiones`; la skill se escribe solo con las «Acepto», y las «Dudas» se conversan. Agregarla a la taxonomía de venom (prefijo R-COD). Ojo: la copia local de `unimar_arch` está atrasada (llega a ADR-0104) y unimar-core no está instalado (clon en `C:\tmp\estandar`).
1. Christian revisa los gaps de Alberto uno por uno con `/venom-skill` (no agregar ninguno sin su aprobación).
2. `spiderman-auditor-unimar`: que reporte unimar-core como «candidatas» que no bloquean (propuesto, sin hacer).
3. Anexo de código por regla en `reglas-ui` (`references/patrones-react.md`) y la regla de piezas compartidas (vieja regla 7 de tonto).
4. Puerta de `SISTEMA.md`: hook PreToolUse en `git push` + paso en `gobernanza.yml`. Hoy no existe ningún control.
5. Que el orquestador proponga la siguiente fase y retome leyendo `intent/`.
6. Retirar las 46 `bmad-*` del TMS; `disable-model-invocation: true` en las skills de otros proyectos.
7. Plugin central `unimar-sdlc` en `unimar-peru/unimar-marketplace`. Borrar carpeta vacía `skills/napkin`.

Artefactos: ciclo https://claude.ai/artifact/LCeCfejMJ31Bh1zCGsxrS4 · mapa de skills https://claude.ai/artifact/3RoByf33w2YNn1FwDYtNrv · cómo se cargan las skills https://claude.ai/artifact/DEKYg3XaLoGX98ayVL51Zk · video `Downloads/SDLC nativo con Claude.mp4`.

**Why:** Christian quiere un solo punto de entrada (`/spiderman-sdlc`), una sola fuente de reglas para construir y probar, y no aceptar reglas que no entiende.
**How to apply:** skill de fase = `spiderman-sdlc-<fase>`; regla nueva solo por venom con aprobación; actualizar el mapa de skills. Ver [[config-claude-push-main]], [[ideas-pasan-por-venom]], [[prototipo-copia-fiel]].
