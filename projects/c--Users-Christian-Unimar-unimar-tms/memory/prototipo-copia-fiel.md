---
name: prototipo-copia-fiel
description: Todo cambio de pantalla empieza con un prototipo que es copia fiel de la pantalla real (develop levantado); nunca de frente al código ni diseñando desde la descripción
metadata:
  node_type: memory
  type: feedback
  originSessionId: c127b88e-f61d-43c1-99dd-02e8422867b2
  modified: 2026-11-28T05:30:45.920Z
---

Un cambio de pantalla («quiero un botón más en Citas») nunca va de frente al código ni se diseña desde lo que Christian describe. Primero se abre la pantalla real de la rama donde se construirá, se copia fiel (HTML y CSS reales, todos los filtros, columnas, acciones y paginador) y sobre esa copia se agrega solo lo pedido, marcado y con vista «Hoy / Con el cambio». Se muestra y se espera su aprobación. Lo hace `spiderman-sdlc-prototipador`.

**Why:** prototipos anteriores de «Citas de transporte» perdieron la barra de filtros y, después, la columna Conductor, la selección, editar/borrar y el paginador; tuvo que repetir que revisara la pantalla (2026-11-28).
**How to apply:** no copiar de `src/apps/prototipo-web` (referencia histórica) ni de artefactos viejos; si producción difiere de develop, avisar. Ver [[skills-sdlc-estructura]].
