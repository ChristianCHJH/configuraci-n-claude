# reglas-ui en unimar-automatizadores (panel de robots)

Cómo se cumple cada regla en `src/apps/panel`. La regla manda; aquí solo está la pieza.

| Regla | Pieza |
|---|---|
| R-UI-04.4 | `motivoDelCodigo` (`funcionalidades/robots/presentacion.ts`): pasa un código de error a palabras, con tildes y siglas (`DPORT caído`). El código crudo solo queda en el detalle de la corrida, para soporte |
| R-UI-15 | `Selector` (`compartido/componentes/selector.tsx`) para un filtro de más de 5 opciones; `Pastilla` (`compartido/componentes/pastilla.tsx`) para los de pocas opciones y los de sí o no |
| R-UI-16 | `Cabecera` (`compartido/componentes/cabecera.tsx`) sobre cada lista con columnas, con las mismas columnas que la fila; `vueltaDelPedido` nombra el intento solo desde el segundo |
