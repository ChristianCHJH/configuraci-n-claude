# Cómo se cumplen las reglas en inmobiliaria-sistema

Forma concreta de las reglas de [../SKILL.md](../SKILL.md) en este repositorio (Angular). La regla
manda; esto dice con qué pieza se cumple aquí.

## R-UI-06 · Celular y tablet

Estándar aplicado en la rama `feat/pantallas-responsivas`. Las tablas pasan a tarjetas con las
clases de `compartido/tabla-apilable.ts`:

- `TABLA_APILABLE_EN_CELULAR`: tarjetas en celular.
- `TABLA_APILABLE_HASTA_ESCRITORIO`: tarjetas por debajo de 1024.
- `TABLA_APILABLE_HASTA_PANTALLA_ANCHA`: tarjetas por debajo de 1280.

A 1280 el menú lateral se abre y deja menos espacio que a 1024 (R-UI-06.3).

## R-UI-08 · Volver lleva a la pantalla de origen

El mecanismo ya existe y toda pantalla nueva lo usa:

- `RegresoService`: `desdeAqui`, `volver`, `irTrasGuardar`, `cambiarRutaSinPerderElOrigen`.
- `<app-regreso>` para la miga y `<app-boton-de-regreso>` para las pantallas de «no encontrado».
- Tras guardar, la navegación reemplaza el formulario en el historial (`replaceUrl: true`).

Una pantalla que vuelve con un `routerLink` fijo a su lista, sin pasar por `RegresoService`,
incumple R-UI-08.1 aunque hoy tenga una sola entrada.
