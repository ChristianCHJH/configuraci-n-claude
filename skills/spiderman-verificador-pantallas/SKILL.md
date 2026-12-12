---
name: spiderman-verificador-pantallas
description: Recorre pantalla por pantalla una app web levantada, con Playwright en cinco anchos (de celular a escritorio), y reporta lo que incumple las reglas de pantalla de la skill reglas-ui (R-UI-xx) — desproporciones, contenido cortado, scroll dentro de scroll, listas sin paginar, tablas que no pasan a tarjetas, datos repetidos o ilógicos, estados de carga, vacío y error, la navegación de regreso (que volver y el Atrás lleven a la pantalla de origen) y lo mínimo vital de la red (nada se consulta antes de pedirlo ni dos veces, buscadores que esperan). SOLO REPORTA, nunca modifica código. Úsala cuando el usuario diga "revisa las pantallas", "verifica la pantalla", "busca errores visuales", "¿se ve bien?", "revisa el responsive", "revisa la navegación", "el botón atrás no regresa", "revisa lo mínimo", "reglas mínimas de la web", "spiderman tonto", "revisa las llamadas", "llama al backend sin que lo pida", "revisa el modal", "información redundante", "se repite el dato" o invoque /spiderman-verificador-pantallas, opcionalmente con una URL o ruta.
---

# Spider-Man verificador de pantallas

Revisa **la pantalla ya construida**, no el código. Abre la app en el
navegador, la recorre pantalla por pantalla en cinco anchos, mira el panel de
red y escribe un reporte de lo que incumple las reglas de pantalla.

## Qué se verifica: las reglas de `reglas-ui`

Las reglas viven en [../reglas-ui/SKILL.md](../reglas-ui/SKILL.md). Léelas
antes de empezar: este verificador no tiene criterios propios. Cada hallazgo
cita la regla que incumple por su número (`R-UI-07.1`). Si el repositorio
tiene anexo en `../reglas-ui/references/<repo>.md`, léelo también: dice con
qué pieza se cumple cada regla en ese código.

Lo que cubre, porque se ve sin guardar nada:

- Completas: R-UI-05 a R-UI-10 y R-UI-14 (toda línea o párrafo de ayuda en gris bajo un campo o una sección es hallazgo, salvo lo que la regla deja).
- Completas también R-UI-15 (un grupo de más de 5 botones de filtro es hallazgo) y R-UI-16 (lista con columnas sin encabezado, o número suelto sin su palabra en celular).
- De las cuatro primeras: 01.4, 02.1–02.3, 04.2–04.4. La 02.4 (doble envío)
  se revisa en el código.

Lo que exige guardar (01.1–01.3, 01.5, 02.4 en vivo, R-UI-03 y 04.1) lo
prueba `spiderman-sdlc-probador`.

Si ves algo que molesta y no está en ninguna regla, no lo reportes como
hallazgo: anótalo al final del reporte como «Candidata a regla», para
revisarla con `venom-skill`.

## Regla de oro: solo mirar

- **No se modifica ningún archivo del proyecto.** Ni un arreglo "rápido". El
  entregable es el reporte; el arreglo lo decide el usuario después.
- **No se envía ningún formulario** ni se pulsa nada que guarde, apruebe,
  rechace o elimine. Sí se puede escribir en un campo, abrir un menú, cambiar
  de pestaña, abrir un diálogo y cerrarlo sin confirmar, pulsar **Cancelar**,
  los enlaces **«← …»** y el **Atrás** del navegador, y simular en el
  navegador de prueba que una consulta falla (paso 2c): ninguno guarda nada.
- Si una pantalla necesita datos para verse mal (cinco lotes, una lista
  larga), se busca un registro que ya los tenga. No se crean datos.

## Pasos

### 1. Qué pantallas y dónde

- Si el usuario dio una URL o ruta, esa. Si no, preguntar una sola vez cuáles;
  "todas" significa leer las rutas del frontend (`*.rutas.ts`,
  `app.routes.ts`, `router/`) y armar la lista.
- La URL base: la que el usuario diga, o la del proyecto levantado
  (en `inmobiliaria-sistema` es `http://127.0.0.1:8380`). Si no responde,
  pedir que levante la app y parar.
- Si redirige al login: buscar credenciales de demo en la documentación o la
  semilla del proyecto; si no hay, pedirlas. No inventar.

### 2. Recorrer cada pantalla en cinco anchos

| Nombre | Ventana |
| --- | --- |
| Escritorio grande | 1920 × 1080 |
| Laptop | 1366 × 768 |
| Tablet horizontal | 1024 × 768 |
| Tablet vertical | 768 × 1024 |
| Celular | 390 × 844 |

Por cada pantalla y cada ancho, con las herramientas `mcp__playwright__*`:

1. `browser_resize` al ancho y `browser_navigate` a la ruta (o recargar).
2. `browser_wait_for` hasta que desaparezca el cargando. Si no desaparece, es
   R-UI-02.1.
3. `browser_evaluate` con el contenido de [sonda.js](sonda.js) (leer el
   archivo y pasarlo entero como función). Devuelve medidas, no opiniones.
4. `browser_take_screenshot` de la ventana visible, guardada como
   `<pantalla>-<ancho>.png` en la carpeta del reporte.
5. Bajar hasta el fondo (`browser_press_key` `End`, o scroll dentro del
   contenedor principal) y otra captura si cambia algo: así se ve R-UI-07.5.
6. Mirar la captura **uno mismo**. La sonda encuentra candidatos; la captura
   confirma. Un hallazgo sin captura que lo muestre no entra al reporte.
7. Los modales y paneles de la pantalla se abren, sin confirmar nada, y se
   miden igual: también se deforman en celular.

### 2b. Recorrer la navegación de regreso (R-UI-08)

Una sola vez, en el ancho de laptop (1366 × 768); no hace falta en los cinco.

1. **Mapa de entradas.** Por cada pantalla de detalle o formulario, listar
   **todas** las pantallas que llevan a ella: buscar en el frontend los
   enlaces y navegaciones hacia su ruta (`routerLink`, `router.navigate`,
   `navigate(`, `href`). Una pantalla con tres entradas son tres recorridos.
2. **Un recorrido por entrada.** Copiar [recorrido-de-regreso.js](recorrido-de-regreso.js),
   llenar `BASE` y `RECORRIDOS` (origen, qué se pulsa para entrar, ruta de
   destino, qué se pulsa para volver, texto esperado) y pasarlo entero a
   `browser_run_code_unsafe`. Por cada recorrido entra desde una antesala,
   vuelve, y pulsa Atrás del navegador: detecta 08.1, 08.2 y 08.3.
3. **A mano**, lo que el script no cubre: cambiar de pestaña dentro de la
   ficha y recargar (`location.reload()`) antes de volver (08.5); pulsar
   Cancelar en cada formulario y después Atrás del navegador (08.4); mirar si
   el acceso al detalle se distingue a simple vista (08.6).
4. **Lo que no se puede probar sin guardar** (el Atrás después de guardar un
   formulario) se revisa en el código, con el mecanismo que diga el anexo del
   repositorio. Se reporta como «verificado en código», nunca como probado en
   pantalla.
5. Si no hay datos para una entrada (no hay separaciones, no hay contrato sin
   firmar), se anota como **no probada** en el reporte, con el motivo. No se
   crean datos para probarla.

### 2c. Revisar la red y los estados (R-UI-10, 07.6, 02 y 04)

Una vez por pantalla, en el ancho de laptop (1366 × 768).
`browser_network_requests` lista lo que salió desde la última navegación
(`static: false` deja solo el backend; `static: true` suma `.js` e imágenes),
y `browser_network_request` con su número muestra el detalle.

1. **Al entrar.** Navegar y leer la lista. Cada petición sirve a algo que ya
   se pinta; si no, es 10.1. La misma URL dos veces, o una por fila, es 10.3.
2. **Al abrir sin tocar.** Abrir cada modal, pestaña o panel **sin tocar
   nada adentro** y volver a leer: lo nuevo queda al final. Lo que salió para
   algo que no se ve es 10.1. Con `static: true`, una ruta o un modal pesado
   (un editor, un mapa, un gráfico) baja su propio `.js`; si no baja nada, ya
   venía con la página (10.5).
3. **Listas.** En la petición de cada tabla o selector, mirar si lleva
   página y límite, y cuántos registros trae (`part: "response-body"`).
   Más de los que se muestran es 07.6.
4. **Buscadores.** Escribir una palabra tecla por tecla (`browser_type` con
   `slowly: true`), capturar mientras se escribe, esperar 2 s y leer la red.
   Sale **una** petición, con el texto y un tope (10.2), y «Buscando…» solo
   cuando sale (02.2). Escribir algo que no existe: la pantalla lo dice
   (02.3). Borrar el texto: no sale nada. Si el buscador filtra en el
   navegador una lista que bajó entera, es 07.6.
5. **Reabrir.** Cerrar y volver a abrir el modal, y simular la vuelta a la
   pestaña con `browser_evaluate`:
   `() => { document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); window.dispatchEvent(new Event('focus')); }`.
   Un catálogo que casi no cambia no se vuelve a pedir (10.4).
6. **Error simulado (04.3).** Con `browser_run_code_unsafe`, hacer fallar en
   el navegador la petición principal de la pantalla (el patrón, el de la
   petición vista en el punto 1) y recargar:
   `async (page) => { await page.route('**/api/servicios**', (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{}' })); await page.reload(); }`.
   Pasar la sonda y capturar. Después, deshacer el fallo:
   `async (page) => { await page.unroute('**/api/servicios**'); await page.reload(); }`.
   No toca el servidor ni los datos.
7. **Doble envío (02.4).** No se prueba sin guardar: se revisa en el código
   —botón deshabilitado mientras va la petición, un solo disparador, cancelar
   al cerrar— y se reporta «verificado en código», como en 2b.4.

En desarrollo, React `StrictMode` monta dos veces y cancela la primera
petición: las `(canceled)` no son el hallazgo; que la petición **exista** sin
que nadie la pidiera, sí. Por cada hallazgo de R-UI-10 se busca en el frontend
la ruta del endpoint y se anota dónde nace (`archivo:línea`). En R-UI-10 y
07.6 la evidencia es la lista de peticiones, no la captura.

### 3. Leer la sonda con criterio

| Campo de la sonda | Regla | Cuándo NO es error |
| --- | --- | --- |
| `scrollDentroDeScroll` | 07.1 | Un menú desplegable o un diálogo con lista larga |
| `scrollConEspacioLibre` | 05.1 | Nunca: si sobra espacio, la altura fija sobra |
| `recortados` | 05.3 | Un carrusel, una animación, un `truncate` con `title` |
| `textoAplastado` | 05.2 | Casi nunca |
| `desbordeHorizontalDePagina`, `salenPorLaDerecha` | 06.1, 07.3 | Nunca |
| `inalcanzables`, `paginaBloqueada` | 07.2 | Un diálogo cerrado que sigue en el DOM |
| `listasLargasSinPaginar` | 07.4 | Un catálogo corto fijo (estados, tipos) |
| `titulos` vs `ultimaMiga`, `titulosRepetidos`, `botonesRepetidos` | 09.3, 09.5 | Botones repetidos por fila de una tabla |
| Línea `FALLA` de `recorrido-de-regreso.js` | 08.1–08.3 | Pantalla con una sola entrada posible y regreso a su padre natural |
| `tablasConScrollHorizontal` | 06.2, 06.3 | Nunca en 390, 768, 1024 ni 1280 |
| `controlesConScrollHorizontal` | 06.5 | Una tira de pestañas que se desplaza y lo muestra |
| `datosPartidos` | 06.6 | Un texto largo de verdad (dirección, observación) |
| `datosRepetidos` | 09.1, 09.2 | Dos datos distintos que coinciden por casualidad (la fecha de emisión y la de hoy) |
| `textoTecnico` | 04.4 | Un texto que la persona escribió así (una observación) |
| `cargandoVisible` | 02.1 | Un punto que late a propósito («en vivo»), o un esqueleto que se va al esperar un poco más |
| `tablasVaciasSinMensaje` | 02.3 | El aviso de vacío está fuera de la tabla, justo debajo |
| `imagenesSinDiferir` | 10.5 | Una imagen apenas debajo del borde, que se ve al bajar un poco |

### 4. Escribir el reporte

Carpeta: `.revision-pantallas/AAAA-MM-DD-HHmm/` en la raíz del proyecto, con
`REPORTE.md` y las capturas. Si la carpeta no está en `.gitignore`, decirlo
al final — no editar el `.gitignore`.

```markdown
# Revisión de pantallas — AAAA-MM-DD

| # | Severidad | Pantalla | Ancho | Regla | Qué pasa |
| --- | --- | --- | --- | --- | --- |
| 1 | Alta | /separaciones/nueva | 1920 | R-UI-07.1 | Lista de lotes con scroll dentro del panel que también baja |
| 2 | Alta | /contratos/:id desde /clientes/:id/lotes | 1366 | R-UI-08.1 | «← Contratos» lleva a la lista y no al cliente del que se vino |
| 3 | Alta | /servicios, modal «Agregar servicio» | 1366 | R-UI-10.1 | Al abrirlo, sin tocar nada, salen 3 `GET /vehiculos/activos` |

## 1. Scroll dentro de scroll en «Los lotes»

- **Dónde**: /separaciones/nueva, 1920 × 1080 y 1366 × 768
- **Qué se ve**: la lista muestra 4 de 5 lotes con barra propia, y el panel
  entero tiene otra barra, con 400 px libres debajo.
- **Evidencia**: ![](separaciones-nueva-1920.png) · sonda:
  `div.max-h-64.overflow-y-auto`, 180 px ocultos, 420 px libres debajo.
- **Sugerencia** (no aplicada): quitar la altura máxima de la lista y dejar
  que el panel use el alto de la ventana.
```

En R-UI-09, la sugerencia dice qué aparición se queda —la más visible o la
que está junto a la acción— y, si la que se va tiene un dato que la otra no
(«2 cuotas vencidas»), dónde podría ir.

Severidad:

- **Bloqueante**: no se puede usar — un botón inalcanzable, datos que no se
  pueden ver de ninguna forma, un cargando que no se va (02.1).
- **Alta**: se usa con esfuerzo — scroll anidado, columna cortada, texto
  aplastado ilegible, volver que lleva a otra pantalla (08.1, 08.3, 08.4),
  texto técnico o error mudo (04.4, 04.3), doble envío (02.4), y lo que
  empeora con los datos: consulta que nadie pidió, búsqueda por tecla, lista
  que pide todo (10.1, 10.2, 07.6).
- **Media**: se ve mal pero se entiende — espacio desperdiciado,
  desproporción, regreso que no nombra el origen o lo pierde (08.2, 08.5),
  acceso al detalle que no se nota (08.6), vacío mudo y aviso distinto (02.3,
  01.4), petición repetida o que no espera (10.3, 10.4, 10.5).
- **Baja**: detalle — repetido o ilógico (R-UI-09, 04.2), «Buscando…» fuera
  de lugar (02.2).

Orden: severidad, luego pantalla. Un mismo defecto en varios anchos es **un**
hallazgo con la lista de anchos, no cinco. Lo que se revisa una sola vez
(R-UI-08, R-UI-10, 07.6, 04.3) lleva el ancho 1366; en R-UI-08, la columna
«Pantalla» dice `destino desde origen`.

El reporte cierra con la tabla de **recorridos de regreso** (cada entrada
probada con OK / FALLA, y las no probadas con su motivo) y, si hubo, la lista
de **candidatas a regla**.

### 5. Responder en el chat

Corto: la ruta del `REPORTE.md`, cuántos hallazgos por severidad y los tres
más graves en una línea cada uno. Cerrar ofreciendo arreglar uno concreto
("¿Arreglo el #1?"). No pegar el reporte en el chat.
