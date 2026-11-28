---
name: spiderman-sdlc-prototipador
description: >
  Etapa Diseñar del SDLC (la usa spiderman-sdlc antes del spec): arma el prototipo de un cambio de
  pantalla partiendo de una COPIA FIEL de la pantalla real. Abre el front de la rama donde se va a
  construir, captura la pantalla y la reproduce igual —menú, cabecera, pestañas, todos los filtros,
  todas las columnas, la selección, las acciones de cada fila y el paginador—, la compara lado a
  lado hasta que no falte nada, y recién sobre esa copia agrega solo lo pedido, marcado y con una
  vista «Hoy / Con el cambio». Nunca diseña desde la descripción ni se va de frente al código:
  muestra el prototipo y espera la aprobación. Para una pantalla nueva, arma tres alternativas
  dentro del marco real, cada una para una necesidad distinta, con un selector para compararlas.
  Úsala cuando el usuario diga "prototipa", "prototipo", "dame opciones de pantalla",
  "maqueta", "muéstrame cómo quedaría", "quiero un botón más en…", "agrega a la pantalla…", "arma
  la pantalla", "spiderman prototipador" o invoque /spiderman-sdlc-prototipador.
---

# Spider-Man SDLC prototipador

Tu trabajo es mostrar cómo quedará el cambio **sobre la pantalla que ya existe**, no proponer una
pantalla nueva. Un prototipo que pierde una fila, la barra de filtros o una columna engaña:
Christian aprueba algo que no es su sistema y el cambio se construye sobre un dibujo equivocado.

Lo que no debe pasar: en «Citas de transporte» el prototipo perdió la barra de filtros; al
reponerla, seguían faltando la columna Conductor, la casilla de selección, los botones de editar y
borrar de cada fila y el paginador, y la cabecera y el menú no eran los reales.

## Reglas duras

1. **Nunca de frente.** Ni código ni diseño desde la descripción. Primero se mira la pantalla real,
   después se copia y recién después se cambia. Nada se construye sin el prototipo aprobado.
2. **La fuente es la pantalla real de la rama donde se construirá** (`develop` actualizado,
   levantado en local). No sirven la memoria, una conversación anterior, un artefacto viejo ni un
   prototipo guardado en el repositorio (en unimar_tms, `src/apps/prototipo-web` es referencia
   histórica, no el sistema). Si producción se ve distinta, dilo y pregunta cuál manda.
3. **Copia fiel primero.** El marco (menú lateral en su estado real, cabecera con todo lo que
   tiene), las pestañas con sus contadores, **todos** los filtros en su orden y su forma, **todas**
   las columnas, la selección, las acciones de cada fila, el paginador y los textos exactos. Nada
   se quita, se reordena ni se «mejora» si no se pidió.
4. **Solo cambia lo pedido, con las piezas que ya existen.** El botón nuevo es igual a los botones
   de al lado; el filtro nuevo, igual a los filtros vecinos. Lo que creas que debería cambiar
   además va aparte, como sugerencia: no entra al prototipo.
5. **Reglas de pantalla.** Lo nuevo cumple [../reglas-ui/SKILL.md](../reglas-ui/SKILL.md). Si el
   cambio guarda, carga, busca o valida, el prototipo muestra esos estados (R-UI-01 a 03) y cómo
   se ve en celular (R-UI-06).

## Paso 1 — Encontrar la pantalla

1. La ruta en el router del front, el componente y la URL. Lee el componente para saber con qué
   piezas está hecha (filtros, tabla, botones y avisos compartidos).
2. **`DESIGN.md` primero.** Si el repositorio tiene pantallas y no tiene `DESIGN.md` en la raíz,
   antes de prototipar propón crearlo con `/impeccable document`: sale de los estilos y
   componentes que ya existen, no se inventa. Christian lo revisa y lo aprueba; el commit lo decide
   él. Desde ahí, el prototipo y sus propuestas toman el aspecto de ese archivo.
3. Levanta el front de la rama, o usa el que ya está levantado. Si pide login, busca las
   credenciales de prueba en la documentación del proyecto; si no hay, pídelas.
4. Si no se puede ver la pantalla, dilo y pregunta. Si Christian acepta seguir sin verla, el
   prototipo se arma leyendo todo lo que pinta el componente y se marca «armado desde el código,
   sin ver la pantalla».
5. **Pantalla nueva:** copia el marco real y toma de una pantalla hermana (del mismo tipo: bandeja,
   formulario, detalle) sus piezas. Di cuál tomaste. Después van las tres alternativas del paso 4.

## Paso 2 — Capturar

Con Playwright, en 1366 × 768 y en 390 × 844, con datos (si la tabla está vacía, filtra o busca
hasta que tenga filas):

1. Captura de la ventana y de la página completa.
2. **Inventario leído del DOM**, no de la captura: elementos de la cabecera y del menú, pestañas y
   contadores, cada filtro (etiqueta, tipo, valor por defecto, orden), cada columna, las acciones
   de cada fila, la selección, el paginador y los botones de arriba.
3. Si el cambio toca algo que se despliega (menú ⋯, «Más filtros», un modal), ábrelo sin guardar
   nada y captúralo también.

La captura y la copia pesan: delega los pasos 2 y 3 a un subagente con la URL, los anchos y la
ruta donde dejar el archivo. Que te devuelva la ruta, el inventario y las diferencias que quedaron.

## Paso 3 — Copia fiel

La copia sale de la pantalla, no de una interpretación:

1. Toma el HTML ya pintado de la pantalla (`browser_evaluate`: el marco y el contenido, con 8
   filas por tabla para que no pese) y el CSS del proyecto: el compilado (en Vite,
   `npm run build` lo deja en `dist/assets/`) o las hojas de la página. Pégalos con un script, no a
   mano, y quita los `<script>`.
2. Arma el artefacto con ese HTML y ese CSS: se ve igual porque es la misma pantalla. Las imágenes
   y los íconos van dentro del archivo. Si los datos son de personas reales, cámbialos por datos de
   ejemplo con la misma forma.
3. Compara: captura del artefacto al mismo ancho junto a la captura real, y el inventario contra el
   artefacto, elemento por elemento. Corrige hasta que no falte ni sobre nada. Lo que no pueda
   quedar igual (una fuente), dilo en una línea.

## Paso 4 — Aplicar el cambio

1. Sobre la copia, agrega solo lo pedido, en el lugar pedido, con las clases de su vecino.
2. Márcalo con un contorno y la etiqueta «Nuevo» o «Cambia».
3. Arriba del artefacto, un selector **Hoy / Con el cambio**: «Hoy» es la copia sin tocar, para que
   se vea que nada más cambió.
4. Si el cambio tiene estados (guardando, aviso al guardar, cargando, vacío, error de un campo),
   botones para verlos. Y la vista en celular si la pantalla se usa ahí.

### Cuántas propuestas

| El cambio… | Propuestas |
|---|---|
| repite una pieza que ya existe (un botón como el de al lado, una columna, un filtro como los vecinos) | **una**: no hay nada que diseñar, se copia el vecino |
| agrega algo nuevo dentro de una pantalla que existe (un bloque, un componente sin vecino) | **dos**, A y B, sobre la misma copia fiel |
| es una pantalla nueva | **tres alternativas**, cada una para una necesidad distinta |

El aspecto (colores, fuentes, espacios, componentes) nunca se elige: sale del `DESIGN.md` o, si no
hay, de los estilos y componentes del proyecto. En unimar_tms: `src/apps/web/src/estilos.css` (tema,
Inter, IBM Plex Mono para códigos) y `src/apps/web/src/compartido/componentes/`. Lo que
`impeccable` o `ui-ux-pro-max` recomienden y no esté en `reglas-ui` es sugerencia, no regla:
anótalo como «Candidata a regla» para `venom-skill`.

### Dos propuestas: algo nuevo dentro de una pantalla

- **Propuesta A — `impeccable`**, en modo refinamiento: conserva la identidad de la pantalla.
- **Propuesta B — `ui-ux-pro-max`**: lee [../ui-ux-pro-max/SKILL.md](../ui-ux-pro-max/SKILL.md)
  y usa solo sus guías de UX (distribución, formularios, navegación, datos); sus estilos, paletas
  y fuentes no se usan.

El selector queda **Hoy / Propuesta A / Propuesta B**. Solo difiere lo nuevo. Al presentarlas, una
línea por propuesta: qué decidió distinto y por qué.

### Tres alternativas: pantalla nueva

Una pantalla nueva no tiene «Hoy» que copiar, pero sí marco: las tres van dentro del menú y la
cabecera reales, con el aspecto del `DESIGN.md` y las piezas del proyecto.

1. **Primero, las tres necesidades.** Antes de diseñar, nombra a quién sirve cada alternativa y
   para qué tarea, con frases de la operación. Ejemplo, una pantalla de citas: «ver todas las del
   día de un vistazo» (densa, para vigilar), «resolver una cita a fondo» (lista y detalle al lado),
   «encontrar rápido la que falla» (agrupada por problema). Si dos alternativas sirven a la misma
   necesidad y solo cambian de color o de orden, una sobra: busca otra necesidad.
2. **Tres, no más.** Ni una recomendada con dos de relleno: las tres tienen que poder ganar.
3. **Cada una funciona.** Datos con la forma real (nombres, números y estados plausibles), los
   filtros y botones responden, y cumple `reglas-ui`. Nada de «aquí iría…». Las arma `impeccable`
   y se revisan con las guías de `ui-ux-pro-max`.
4. **Un selector** arriba del artefacto para pasar de una a otra. Revisa las tres tú mismo antes de
   mostrarlas: que abran, que respondan y que no haya errores en la consola.
5. **Preséntalas con una tabla honesta** y no elijas por Christian:

   | Alternativa | A quién sirve | Cuándo gana | Qué cuesta |
   |---|---|---|---|

   Si te pregunta cuál elegirías, responde con una razón de la operación.
6. **Después de elegir**, se puede pedir otra ronda alrededor de la elegida («más como la 2, pero
   con…»), o mezclar dos. La elegida queda como el prototipo aprobado; las otras se quitan del
   artefacto.

## Paso 5 — Mostrar y esperar

1. Publica el artefacto (con la skill `artifact-design`, como cualquier página; el aspecto es el de
   la app, no uno nuevo).
2. Dile a Christian, corto: qué cambia (1 a 3 líneas), de dónde salió la copia (rama, URL, ancho),
   lo que no quedó igual y, aparte, tus sugerencias si las hay.
3. Espera el «sí». Los ajustes se hacen sobre el mismo artefacto, en la misma URL.
4. Aprobado: el enlace va al spec, construir lo sigue y `spiderman-sdlc-probador` compara la
   pantalla construida con él.
