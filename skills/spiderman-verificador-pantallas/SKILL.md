---
name: spiderman-verificador-pantallas
description: Recorre pantalla por pantalla una app web levantada, con Playwright en cinco anchos (de celular a escritorio), y reporta lo que no cuadra o está desencajado — desproporciones, contenido cortado, scroll dentro de scroll, listas sin paginar, tablas que no pasan a tarjetas, datos repetidos o ilógicos, estados de carga, vacío y error, la navegación de regreso (que volver y el Atrás lleven a la pantalla de origen) y lo mínimo vital de la red (nada se consulta antes de pedirlo ni dos veces, buscadores que esperan). SOLO REPORTA, nunca modifica código. Úsala cuando el usuario diga "revisa las pantallas", "verifica la pantalla", "busca errores visuales", "¿se ve bien?", "revisa el responsive", "revisa la navegación", "el botón atrás no regresa", "revisa lo mínimo", "reglas mínimas de la web", "spiderman tonto", "revisa las llamadas", "llama al backend sin que lo pida", "revisa el modal", "información redundante", "se repite el dato" o invoque /spiderman-verificador-pantallas, opcionalmente con una URL o ruta.
---

# Spider-Man verificador de pantallas

Revisa **la pantalla ya construida**, no el código. Abre la app en el
navegador, la recorre pantalla por pantalla en cinco anchos, mira el panel de
red y escribe un reporte de lo que no cuadra o está desencajado.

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

## Lista de verificación

Un chequeo por línea; el código lleva al detalle de su regla.

### Layout y proporción

- A.1 Panel con altura fija o scroll propio mientras sobra espacio.
- A.2 Columna aplastada: texto partido palabra por palabra.
- A.3 Botón, columna o texto cortado a medias.
- A.5 Campo gigante, tarjeta enorme o alturas desparejas entre hermanos.

### Responsivo: 1920, 1366, 1024, 768 y 390

- A.4 La pantalla se sale por la derecha o se encima al achicar.
- D.1 Tabla con scroll horizontal en celular o tablet en vez de tarjetas.
- D.2 Tabla que se ve como tabla y aun así se desplaza de lado.
- D.3 Lista y detalle lado a lado cuando ya no caben.
- D.4 Pestañas, segmentos o filas de botones con una opción a medias.
- D.5 Correo, monto, fecha o código partido sin sentido.
- D.6 Hueco entre tarjetas por una grilla de alto fijo.
- D.7 Menú lateral en celular que tapa y no se cierra.

### Scroll y paginación

- B.1 Scroll dentro de scroll.
- B.2 Contenido al que no se puede bajar.
- B.3 Scroll horizontal de la página entera.
- B.4 Más de 50 filas sin paginador.
- B.5 Último elemento tapado por una barra o un pie fijo.
- B.6 Tabla o selector que pide todos los registros, aunque pagine en pantalla.

### Navegación de regreso

- C.1 Volver lleva a una pantalla fija y no a la de origen.
- C.2 El regreso no nombra a dónde lleva.
- C.3 Atrás del navegador en bucle.
- C.4 El formulario queda en el historial.
- C.5 El origen se pierde al cambiar de pestaña o recargar.
- C.6 El acceso al detalle parece un dato y no se nota.

### Textos y contenido

- E.1 El mismo dato dos veces en la vista, aunque cambie el formato.
- E.2 Nota o ayuda que repite una fila, un chip, una columna o la etiqueta.
- E.3 Título repetido o que contradice a la miga.
- E.4 Columna que repite otra.
- E.5 Botones repetidos.
- E.6 Botón activo que no hace nada; texto que no se entiende.

### Estados: cargando, vacío y error

- F.1 Cargando que no se va, o pantalla en blanco sin aviso.
- F.2 Tabla, lista o búsqueda vacía que no lo dice.
- F.3 Texto técnico a la vista: `undefined`, `NaN`, `500`, `TypeError`.
- F.4 La consulta falla y la pantalla sigue como si nada.
- F.5 «Buscando…» mientras se escribe o encima de otro control.
- F.6 Aviso distinto al del resto de la app, o `alert()` del navegador.

### Lo mínimo vital: la red

- G.1 Abrir pantalla, modal o pestaña consulta lo que aún no se ve.
- G.2 Buscador sin espera: una petición por tecla.
- G.3 La misma petición dos veces, o una por fila.
- G.4 Catálogo que se vuelve a pedir en cada apertura.
- G.5 Un gesto, dos peticiones: guardar no se bloquea mientras va.
- G.6 Se descarga lo pesado que no se abrió.

## Las siete reglas

### Regla A — Desproporción y responsive

1. **Espacio desperdiciado**: un panel con scroll interno o altura fija
   mientras sobra espacio libre al lado o debajo.
2. **Columnas aplastadas**: texto partido palabra por palabra
   (`Mz. / J1 / · Lote / 9`) porque su columna quedó angosta y otra se come
   el ancho.
3. **Contenido cortado**: una columna, botón o texto que se ve a medias
   (`Qui` en vez de `Quitar`) porque el contenedor lo recorta.
4. **Se deforma al achicar**: la pantalla sale de la ventana por la derecha,
   se encima, o el diseño no se reacomoda en tablet ni celular.
5. **Proporción rara**: un campo gigante para un dato corto, una tarjeta
   enorme con dos líneas, alturas desparejas entre elementos hermanos.

### Regla B — Scroll y paginación

1. **Scroll dentro de scroll**: un contenedor con barra propia dentro de otro
   que también tiene barra (o dentro de la página que ya baja).
2. **No se puede bajar**: contenido por debajo del borde de la ventana sin
   ninguna forma de llegar a él.
3. **Scroll horizontal de la página entera**: siempre es un error.
4. **Listas sin paginar**: más de 50 filas cargadas de golpe sin paginador,
   o una tabla que crece sin límite.
5. **El último elemento no se alcanza**: al bajar del todo, el botón final o
   la última fila quedan tapados (por una barra fija, un pie, etc.).
6. **Lista que pide todo**: la petición de una tabla o un selector no lleva
   `pagina` ni `limite` (un `/activos`, un `/todos`) y el catálogo puede
   crecer —vehículos, conductores, clientes—, aunque la pantalla muestre un
   paginador y corte en el navegador. Paginación, filtros y búsqueda viajan
   al servidor. Se ve en el panel de red (paso 2c).

### Regla C — Navegación de regreso («de dónde vengo»)

En diseño de interfaces se llama **navegación de regreso** (*back
navigation*); la línea `Clientes / CESAR ABAD` de arriba es la **miga de pan**
(*breadcrumb*). La regla: **volver lleva a la pantalla de la que se vino, no a
una pantalla fija.** Si entré al contrato desde la ficha del cliente, volver me
deja en la ficha del cliente, no en la lista de contratos.

1. **Volver va a otra pantalla**: el «←», la miga o el Cancelar llevan a una
   pantalla fija (la lista del módulo) aunque se haya entrado desde otra.
   Se prueba **por cada entrada distinta** a la pantalla, no una sola vez.
2. **El regreso no nombra el origen**: dice «← Contratos» cuando se vino del
   cliente. Tiene que decir a dónde va a llevar («← CESAR ABAD ABAD»).
3. **Atrás del navegador en bucle**: después de volver, el Atrás del navegador
   regresa a la pantalla que se acaba de dejar (ida y vuelta infinita) en vez
   de seguir hacia la anterior.
4. **El formulario queda en el historial**: después de Cancelar (o de guardar),
   el Atrás del navegador reabre el formulario.
5. **El origen se pierde a mitad de camino**: al cambiar de pestaña dentro de
   la ficha, o al recargar la página, el regreso vuelve a la pantalla fija.
6. **El acceso no se nota**: la única forma de abrir el detalle es un texto
   enlazado que parece un dato (un número de contrato en gris). Debe haber un
   botón o enlace visible («Ver contrato»), como en las otras tablas.

### Regla D — Responsivo: celular y tablet

La pantalla tiene que **usarse** en celular (390) y tablet (768 y 1024), no
solo no romperse. Lo que se decide acá es el estándar que ya se aplicó en
`inmobiliaria-sistema` (rama `feat/pantallas-responsivas`):

1. **Tabla con scroll horizontal propio** en celular o tablet: error. Por
   debajo del ancho donde la tabla ya no cabe, cada fila pasa a **tarjeta**
   (una columna en celular, dos en tablet) con la etiqueta de cada dato. En
   `inmobiliaria-sistema` se hace con `TABLA_APILABLE_EN_CELULAR`,
   `TABLA_APILABLE_HASTA_ESCRITORIO` (tarjetas bajo 1024) o
   `TABLA_APILABLE_HASTA_PANTALLA_ANCHA` (tarjetas bajo 1280), de
   `compartido/tabla-apilable.ts`.
2. **Tabla que se muestra como tabla y aun así se desplaza de lado**: error.
   Su ancho mínimo tiene que caber en el ancho útil de ese tamaño. Ojo: a
   1280 el menú lateral se abre y deja **menos** espacio que a 1024.
3. **Lista y detalle lado a lado** (bandejas por validar): donde no caben las
   dos, se muestra una u otra con un botón para volver a la lista. El detalle
   que aparece debajo de la lista, fuera de vista, es error.
4. **Control cortado**: pestañas, controles segmentados o filas de botones que
   dejan una opción a medias (`Yap` en vez de `Yape`). Se parten en líneas o
   se desplazan con una señal visible de que hay más.
5. **Dato partido sin sentido**: correo o código partido letra por letra, o un
   monto con `S/` arriba y el número abajo. Un correo se parte en la `@`; un
   monto, una fecha o un código no se parten.
6. **Hueco entre tarjetas** porque una grilla de alto fijo estira sus filas.
7. **Menú lateral en celular**: se abre como cajón y se cierra; nunca tapa la
   pantalla sin forma de cerrarlo.

Qué pantallas se miran con datos: si una tabla está vacía, el apilado no se ve;
se busca un registro que la llene (regla de oro: no se crean datos). La que
queda sin datos se anota como **no probada con datos**.

### Regla E — Redundante o ilógico: un dato, un lugar

Una vista dice cada dato **una sola vez**. Si aparece dos veces —aunque cambie
la redacción o el formato—, una sobra.

1. **El mismo dato dos veces**: la misma fecha, monto, estado, nombre o
   contador en dos bloques de la vista. «Próxima cuota · vence el
   21/10/2026» en el recuadro y «próximo vencimiento el 21 de octubre de
   2026» bajo la barra; el estado como chip y como texto al lado; el nombre
   del registro en la cabecera y en la primera tarjeta; el mismo total en el
   resumen y en el pie de la tabla de al lado.
2. **Nota que repite**: una nota, franja o texto de ayuda que dice lo que ya
   dice una fila, un chip, una columna o la etiqueta del campo («La cuota
   inicial trae descontados los S/ 300.00» sobre una fila que ya lo dice).
3. **Título repetido o que contradice**: barra superior, miga, `h1` y enlace
   de regreso con el mismo nombre; o un título que contradice a la miga
   (`Separar un lote` vs `Separar 5 lotes`).
4. **Columna que repite otra**: código y nombre iguales, o un tipo que ya dice
   el título de la sección.
5. **Botones repetidos**: dos botones con el mismo texto y la misma acción en
   la vista.
6. **Ilógico**: un botón activo que no puede hacer nada, un texto que no se
   entiende.

**No cuenta**: el dato en el listado y en su ficha (son pantallas distintas);
el que aparece dos veces porque cada aparición sirve a una acción distinta (el
monto en la fila y prellenado en el formulario que la fila abre); el
placeholder que repite la etiqueta pero aporta un ejemplo o un formato.

**La sugerencia** dice qué aparición se queda —la más visible o la que está
junto a la acción— y, si la que se va tiene un dato que la otra no
(«2 cuotas vencidas»), dónde podría ir. Si la repetición viene de los datos
(filas duplicadas en un catálogo), se reporta como problema de datos, no de
pantalla.

### Regla F — Estados: cargando, vacío y error

Toda consulta muestra **cargando**, **vacío** y **error** en palabras del
usuario y en el idioma de la app.

1. **Cargando eterno**: el indicador de carga no se va, o la pantalla queda en
   blanco sin decir que está cargando.
2. **Vacío mudo**: una tabla, lista o búsqueda sin resultados que no dice
   nada —la cabecera de la tabla sola, un panel en blanco—. Tiene que decirlo:
   «No hay servicios para esta fecha».
3. **Texto técnico a la vista**: `undefined`, `null`, `NaN`,
   `[object Object]`, `Invalid Date`, `500`, `TypeError`,
   `Http failure response`, un stack, o un mensaje en inglés en una app en
   español.
4. **Error mudo**: la consulta falla y la pantalla queda vacía o cargando,
   como si no hubiera pasado nada.
5. **«Buscando…» fuera de lugar**: aparece mientras se escribe, antes de que
   salga la petición, o encima de otro control (la X del campo). Va donde va
   la lista, y solo cuando la petición sale.
6. **Aviso distinto**: el mismo tipo de aviso (éxito, error, confirmación,
   campo obligatorio) se ve o se dice distinto de una pantalla a otra, o sale
   un `alert()` nativo del navegador. Es señal de una pieza reinventada en
   vez de la compartida.

### Regla G — Lo mínimo vital: la red, todo a demanda

Lo que hasta la web más simple cumple: **no se consulta nada que la persona
todavía no pidió**. Se mira en el panel de red (paso 2c).

1. **Consulta que nadie pidió**: abrir una pantalla, un modal o una pestaña
   consulta lo que aún no se muestra —las opciones de un selector cerrado, el
   contenido de una pestaña sin abrir—. El selector consulta al hacer clic o
   al escribir. Al entrar solo carga lo que la pantalla pinta apenas abre: el
   listado principal, el registro que se ve.
2. **Buscador sin espera**: sale una petición por tecla. Lo correcto: desde 1
   carácter, tras 1 s sin teclear, una sola petición al servidor con el texto
   y un tope (`?buscar=…&limite=10`); la anterior se cancela y el texto vacío
   no consulta. Si el buscador filtra en el navegador una lista que bajó
   entera, es B.6.
3. **Lo mismo dos veces**: la misma petición sale dos veces por un solo
   gesto; una petición por fila (50 filas, 50 peticiones); un catálogo pedido
   solo para pintar un nombre que ya venía en otra respuesta.
4. **Catálogo que se vuelve a pedir**: cerrar y volver a abrir el modal, o
   volver a la pestaña del navegador, repite la consulta de un catálogo que
   casi no cambia.
5. **Un gesto, dos peticiones**: el botón de guardar no se deshabilita
   mientras la petición va en vuelo (doble clic, dos registros), o el
   `submit` dispara además un `onClick` que también guarda. Cerrar el modal o
   navegar tampoco cancela lo que quedó en vuelo.
6. **Lo pesado no espera**: al entrar se descarga el código de modales,
   pestañas o rutas que no se abrieron (sin `lazy` ni import dinámico), o
   imágenes que están fuera de la vista.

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
   F.1.
3. `browser_evaluate` con el contenido de [sonda.js](sonda.js) (leer el
   archivo y pasarlo entero como función). Devuelve medidas, no opiniones.
4. `browser_take_screenshot` de la ventana visible, guardada como
   `<pantalla>-<ancho>.png` en la carpeta del reporte.
5. Bajar hasta el fondo (`browser_press_key` `End`, o scroll dentro del
   contenedor principal) y otra captura si cambia algo: así se ve la regla
   B.5.
6. Mirar la captura **uno mismo**. La sonda encuentra candidatos; la captura
   confirma. Un hallazgo sin captura que lo muestre no entra al reporte.
7. Los modales y paneles de la pantalla se abren, sin confirmar nada, y se
   miden igual: también se deforman en celular.

### 2b. Recorrer la navegación de regreso (regla C)

Una sola vez, en el ancho de laptop (1366 × 768); no hace falta en los cinco.

1. **Mapa de entradas.** Por cada pantalla de detalle o formulario, listar
   **todas** las pantallas que llevan a ella: buscar en el frontend los
   enlaces y navegaciones hacia su ruta (`routerLink`, `router.navigate`,
   `href`). Una pantalla con tres entradas son tres recorridos.
2. **Un recorrido por entrada.** Copiar [recorrido-de-regreso.js](recorrido-de-regreso.js),
   llenar `BASE` y `RECORRIDOS` (origen, qué se pulsa para entrar, ruta de
   destino, qué se pulsa para volver, texto esperado) y pasarlo entero a
   `browser_run_code_unsafe`. Por cada recorrido entra desde una antesala,
   vuelve, y pulsa Atrás del navegador: detecta C.1, C.2 y C.3.
3. **A mano**, lo que el script no cubre: cambiar de pestaña dentro de la
   ficha y recargar (`location.reload()`) antes de volver (C.5); pulsar
   Cancelar en cada formulario y después Atrás del navegador (C.4); mirar si
   el acceso al detalle se distingue a simple vista (C.6).
4. **Lo que no se puede probar sin guardar** (el Atrás después de guardar un
   formulario) se revisa en el código: tras guardar, la navegación debe
   reemplazar el formulario en el historial (`replaceUrl: true` o el
   mecanismo del proyecto). Se reporta como «verificado en código», nunca como
   probado en pantalla.
5. Si no hay datos para una entrada (no hay separaciones, no hay contrato sin
   firmar), se anota como **no probada** en el reporte, con el motivo. No se
   crean datos para probarla.

En `inmobiliaria-sistema` el mecanismo ya existe y toda pantalla nueva debe
usarlo: `RegresoService` (`desdeAqui`, `volver`, `irTrasGuardar`,
`cambiarRutaSinPerderElOrigen`), `<app-regreso>` para la miga y
`<app-boton-de-regreso>` para las pantallas de «no encontrado». Una pantalla
que vuelve con un `routerLink` fijo a su lista, sin pasar por él, es hallazgo
C.1 aunque hoy tenga una sola entrada.

### 2c. Revisar la red y los estados (reglas G, B.6 y F)

Una vez por pantalla, en el ancho de laptop (1366 × 768).
`browser_network_requests` lista lo que salió desde la última navegación
(`static: false` deja solo el backend; `static: true` suma `.js` e imágenes),
y `browser_network_request` con su número muestra el detalle.

1. **Al entrar.** Navegar y leer la lista. Cada petición sirve a algo que ya
   se pinta; si no, es G.1. La misma URL dos veces, o una por fila, es G.3.
2. **Al abrir sin tocar.** Abrir cada modal, pestaña o panel **sin tocar
   nada adentro** y volver a leer: lo nuevo queda al final. Lo que salió para
   algo que no se ve es G.1. Con `static: true`, una ruta o un modal pesado
   (un editor, un mapa, un gráfico) baja su propio `.js`; si no baja nada, ya
   venía con la página (G.6).
3. **Listas.** En la petición de cada tabla o selector, mirar si lleva
   `pagina` y `limite`, y cuántos registros trae (`part: "response-body"`).
   Más de los que se muestran es B.6.
4. **Buscadores.** Escribir una palabra tecla por tecla (`browser_type` con
   `slowly: true`), capturar mientras se escribe, esperar 2 s y leer la red.
   Sale **una** petición, con el texto y un tope (G.2), y «Buscando…» solo
   cuando sale (F.5). Escribir algo que no existe: la pantalla lo dice (F.2).
   Borrar el texto: no sale nada.
5. **Reabrir.** Cerrar y volver a abrir el modal, y simular la vuelta a la
   pestaña con `browser_evaluate`:
   `() => { document.dispatchEvent(new Event('visibilitychange', { bubbles: true })); window.dispatchEvent(new Event('focus')); }`.
   Un catálogo que casi no cambia no se vuelve a pedir (G.4).
6. **Error simulado (F.4).** Con `browser_run_code_unsafe`, hacer fallar en
   el navegador la petición principal de la pantalla (el patrón, el de la
   petición vista en el punto 1) y recargar:
   `async (page) => { await page.route('**/api/servicios**', (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{}' })); await page.reload(); }`.
   Pasar la sonda y capturar. Después, deshacer el fallo:
   `async (page) => { await page.unroute('**/api/servicios**'); await page.reload(); }`.
   No toca el servidor ni los datos.
7. **Doble envío (G.5).** No se prueba sin guardar: se revisa en el código
   —botón deshabilitado mientras va la petición, un solo disparador, cancelar
   al cerrar— y se reporta «verificado en código», como en 2b.4.

En desarrollo, React `StrictMode` monta dos veces y cancela la primera
petición: las `(canceled)` no son el hallazgo; que la petición **exista** sin
que nadie la pidiera, sí. Por cada hallazgo de G se busca en el frontend la
ruta del endpoint y se anota dónde nace (`archivo:línea`). En G y B.6 la
evidencia es la lista de peticiones, no la captura.

### 3. Leer la sonda con criterio

| Campo de la sonda | Regla | Cuándo NO es error |
| --- | --- | --- |
| `scrollDentroDeScroll` | B.1 | Un menú desplegable o un diálogo con lista larga |
| `scrollConEspacioLibre` | A.1 | Nunca: si sobra espacio, la altura fija sobra |
| `recortados` | A.3 | Un carrusel, una animación, un `truncate` con `title` |
| `textoAplastado` | A.2 | Casi nunca |
| `desbordeHorizontalDePagina`, `salenPorLaDerecha` | A.4, B.3 | Nunca |
| `inalcanzables`, `paginaBloqueada` | B.2 | Un diálogo cerrado que sigue en el DOM |
| `listasLargasSinPaginar` | B.4 | Un catálogo corto fijo (estados, tipos) |
| `titulos` vs `ultimaMiga`, `titulosRepetidos`, `botonesRepetidos` | E.3, E.5 | Botones repetidos por fila de una tabla |
| Línea `FALLA` de `recorrido-de-regreso.js` | C.1–C.3 | Pantalla con una sola entrada posible y regreso a su padre natural |
| `tablasConScrollHorizontal` | D.1, D.2 | Nunca en 390, 768, 1024 ni 1280 |
| `controlesConScrollHorizontal` | D.4 | Una tira de pestañas que se desplaza y lo muestra |
| `datosPartidos` | D.5 | Un texto largo de verdad (dirección, observación) |
| `datosRepetidos` | E.1, E.2 | Dos datos distintos que coinciden por casualidad (la fecha de emisión y la de hoy) |
| `textoTecnico` | F.3 | Un texto que la persona escribió así (una observación) |
| `cargandoVisible` | F.1 | Un punto que late a propósito («en vivo»), o un esqueleto que se va al esperar un poco más |
| `tablasVaciasSinMensaje` | F.2 | El aviso de vacío está fuera de la tabla, justo debajo |
| `imagenesSinDiferir` | G.6 | Una imagen apenas debajo del borde, que se ve al bajar un poco |

### 4. Escribir el reporte

Carpeta: `.revision-pantallas/AAAA-MM-DD-HHmm/` en la raíz del proyecto, con
`REPORTE.md` y las capturas. Si la carpeta no está en `.gitignore`, decirlo
al final — no editar el `.gitignore`.

```markdown
# Revisión de pantallas — AAAA-MM-DD

| # | Severidad | Pantalla | Ancho | Regla | Qué pasa |
| --- | --- | --- | --- | --- | --- |
| 1 | Alta | /separaciones/nueva | 1920 | B.1 | Lista de lotes con scroll dentro del panel que también baja |
| 2 | Alta | /contratos/:id desde /clientes/:id/lotes | 1366 | C.1 | «← Contratos» lleva a la lista y no al cliente del que se vino |
| 3 | Alta | /servicios, modal «Agregar servicio» | 1366 | G.1 | Al abrirlo, sin tocar nada, salen 3 `GET /vehiculos/activos` |

## 1. Scroll dentro de scroll en «Los lotes»

- **Dónde**: /separaciones/nueva, 1920 × 1080 y 1366 × 768
- **Qué se ve**: la lista muestra 4 de 5 lotes con barra propia, y el panel
  entero tiene otra barra, con 400 px libres debajo.
- **Evidencia**: ![](separaciones-nueva-1920.png) · sonda:
  `div.max-h-64.overflow-y-auto`, 180 px ocultos, 420 px libres debajo.
- **Sugerencia** (no aplicada): quitar la altura máxima de la lista y dejar
  que el panel use el alto de la ventana.
```

Severidad:

- **Bloqueante**: no se puede usar — un botón inalcanzable, datos que no se
  pueden ver de ninguna forma, un cargando que no se va (F.1).
- **Alta**: se usa con esfuerzo — scroll anidado, columna cortada, texto
  aplastado ilegible, volver que lleva a otra pantalla (C.1, C.3, C.4), texto
  técnico o error mudo (F.3, F.4), doble envío (G.5), y lo que empeora con los
  datos: consulta que nadie pidió, búsqueda por tecla, lista que pide todo
  (G.1, G.2, B.6).
- **Media**: se ve mal pero se entiende — espacio desperdiciado,
  desproporción, regreso que no nombra el origen o lo pierde (C.2, C.5),
  acceso al detalle que no se nota (C.6), vacío mudo y aviso distinto (F.2,
  F.6), petición repetida o que no espera (G.3, G.4, G.6).
- **Baja**: detalle — repetido o ilógico (E), «Buscando…» fuera de lugar
  (F.5).

Orden: severidad, luego pantalla. Un mismo defecto en varios anchos es **un**
hallazgo con la lista de anchos, no cinco. Lo que se revisa una sola vez (C,
G, B.6, F.4) lleva el ancho 1366; en C, la columna «Pantalla» dice
`destino desde origen`.

El reporte cierra con la tabla de **recorridos de regreso**: cada entrada
probada con OK / FALLA, y las no probadas con su motivo.

### 5. Responder en el chat

Corto: la ruta del `REPORTE.md`, cuántos hallazgos por severidad y los tres
más graves en una línea cada uno. Cerrar ofreciendo arreglar uno concreto
("¿Arreglo el #1?"). No pegar el reporte en el chat.
