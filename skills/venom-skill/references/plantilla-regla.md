# Plantilla de una regla

Así se escribe una regla dentro de su skill de reglas. Ejemplo real, de `reglas-ui`:

```markdown
### R-UI-03 · Validar lo que se escribe

**Por qué:** un dato mal escrito que pasa se vuelve un dato malo en la base; un error que no dice
cómo corregir obliga a adivinar.
Fuente: Nielsen, heurística 5 · WCAG 2.2, criterios 3.3.1 y 3.3.3.

- **Al diseñar:** cada campo tiene su tipo, si es obligatorio y su rango.
- **Al construir:**
  1. El campo usa el tipo correcto y no acepta lo que no corresponde.
  2. El error aparece junto al campo y dice cómo corregir.
  3. Si algo falla, no se pierde lo que la persona ya escribió.
  4. La API valida lo mismo.
- **Se prueba (probador):** texto donde van números, obligatorios vacíos, fuera de rango.
```

Reglas de la plantilla:

- El código usa el prefijo de su skill: `R-UI`, `R-BACK`, `R-BD`, `R-SEG`. Los puntos de
  «Al construir» van numerados para citarlos (`R-UI-03.2`). Un número no se reutiliza ni se
  cambia: una regla retirada queda como «Retirada (fecha): motivo».
- **Por qué** va primero y en palabras simples: es lo que Christian lee para aceptarla.
- Siempre los dos momentos: qué se decide al diseñar y qué se hace al construir.
- La regla no nombra un proyecto. La forma concreta de un repositorio va en
  `references/<repo>.md` de la misma skill.
- **Se prueba** dice quién la verifica (probador, verificador, guardia, revisión del PR) y cómo.
  Sin eso, la regla es solo un consejo: dilo.
- Al agregarla, se suma su fila al índice de la skill, con su origen y la fecha de aprobación.
