---
name: ideas-pasan-por-venom
description: "Cuando Christian trae una idea de cómo debe trabajar Claude, aplicar el criterio de venom-skill: cuestionar dónde va y crear o acoplar la skill"
metadata:
  node_type: memory
  type: feedback
  originSessionId: c127b88e-f61d-43c1-99dd-02e8422867b2
  modified: 2026-11-28T05:30:41.642Z
---

Cuando Christian trae una idea sobre cómo debe trabajar Claude (aunque no invoque `/venom-skill`), se aplica su criterio: ¿amerita?, ¿es regla (va a `reglas-<área>`), forma de trabajar (va a la skill de su fase) o decisión del proyecto (CLAUDE.md/ADR)? Se cuestiona dónde va, se acopla a una skill existente si alguna hace ese trabajo, y solo si no, se crea una nueva.

**Why:** lo pidió el 2026-11-28 («yo te paso una idea y tú la conviertes en skill… cuestiona si es ahí donde debe ir… si no amerita, acóplala»). No quiere reglas sueltas ni aceptar nada sin entender por qué importa.
**How to apply:** responder con el porqué y el lugar elegido en pocas líneas; las reglas sí esperan su aprobación explícita. Ver [[skills-sdlc-estructura]].
