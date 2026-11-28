# Plantilla de una regla dentro de una skill de dominio

```markdown
### R-SEG-01 · Autorización a nivel de objeto (BOLA / IDOR)

**Qué evita:** que un usuario lea o cambie un registro de otra sede pasando su id.
Fuente: OWASP API1:2023 · CWE-639.

**Al escribir el spec (Diseñar):** por cada ruta con id, decir a quién pertenece el recurso
(sede, conductor, global) y qué responde si no es suyo.

**Al escribir el código (Construir):** toda ruta con `:id` de un recurso de sede cumple una de tres:
1. lleva `@AcotadaASede`;
2. se acota en la consulta (`condicionDeSede`) y figura en `ACOTADA_EN_LA_CONSULTA`;
3. es global y figura en `GLOBALES_CON_MOTIVO` con el motivo escrito.
Los ids que llegan en el cuerpo se validan igual.

**Cómo se verifica:** `cobertura-de-sede.spec.ts` y una prueba de integración: otra sede → 404.

**Origen:** Gaps de Alberto, G01 (2026-11-27).
```

Reglas de la plantilla:

- El código de la regla usa el prefijo del dominio: `R-SEG`, `R-BD`, `R-SQL`, `R-CONC`, `R-INT`,
  `R-CONT`, `R-ARQ`, `R-UI`, `R-GOB`.
- Siempre dos momentos: qué se decide al diseñar y qué se hace al construir.
- La forma de cumplirla nombra lo que existe en el repositorio, no un ejemplo genérico.
- Sin «Cómo se verifica», la regla es solo un consejo: dilo si no hay guardia ni prueba.
