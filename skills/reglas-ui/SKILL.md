---
name: reglas-ui
description: >
  Reglas de pantalla del flujo SDLC, en un solo lugar: confirmar lo que se guarda, mostrar que algo
  está cargando, validar lo que se escribe, que cada control responda, buen uso del espacio,
  celular y tablet, scroll y paginación, volver a la pantalla de origen, un dato en un solo lugar y
  no consultar nada que no se pidió, que cada acción diga qué hace (tooltip con la pieza compartida), usar siempre las piezas compartidas del proyecto, que el Excel salga con formato, colores del sistema y un nombre de archivo legible, filtros con muchas opciones en un selector y filas con encabezado y el dato principal primero. Úsala al diseñar o prototipar una pantalla, al escribir el spec
  de un cambio con pantalla y al escribir o revisar código de frontend. spiderman-sdlc-probador,
  spiderman-verificador-pantallas y spiderman-sdlc-prototipador verifican estas mismas reglas por
  su número (R-UI-xx).
---

# Reglas de pantalla

Una regla vive aquí y en ningún otro lado. Construir la aplica; el prototipador, el probador y el
verificador la comprueban citando su número. Si un probador encuentra algo que no está aquí, no lo
agrega a su lista: lo trae a `venom-skill`, y entra solo si Christian lo entiende y lo aprueba.

Cada regla dice por qué importa, qué se decide al diseñar, qué se hace al construir y cómo se
prueba. Si el proyecto ya tiene un componente para avisos, carga, errores o tablas, se usa ese: no
se inventa otro. Si el repositorio tiene anexo en [references/](references/) (por ejemplo
`references/inmobiliaria-sistema.md`), ahí está cómo se cumple cada regla en ese código.

## Índice

| Regla | Qué pide | Origen |
|---|---|---|
| R-UI-01 | Confirmar lo que se guarda; cancelar no guarda nada | acordada con Christian, 2026-11-28 |
| R-UI-02 | Mostrar que algo está pasando: cargando, vacío, guardando | acordada con Christian, 2026-11-28 |
| R-UI-03 | Validar lo que se escribe | acordada con Christian, 2026-11-28 |
| R-UI-04 | Cada control responde y los errores se entienden | acordada con Christian, 2026-11-28 |
| R-UI-05 | El espacio se usa bien | verificador de pantallas (regla A) |
| R-UI-06 | Se usa en celular y tablet | verificador de pantallas (reglas A y D) |
| R-UI-07 | Scroll y paginación | verificador de pantallas (regla B) |
| R-UI-08 | Volver lleva a la pantalla de origen | verificador de pantallas (regla C) |
| R-UI-09 | Un dato, un lugar | verificador de pantallas (regla E) |
| R-UI-10 | Nada se consulta antes de pedirlo | verificador de pantallas (regla G) |
| R-UI-11 | Cada acción dice qué hace | acordada con Christian, 2026-12-10 |
| R-UI-12 | Una pieza compartida por cada cosa que se repite | acordada con Christian, 2026-12-10 |
| R-UI-13 | El Excel sale listo para usar | acordada con Christian, 2026-12-10 |
| R-UI-14 | Sin textos de ayuda que nadie pidió | acordada con Christian, 2026-12-12 |
| R-UI-15 | Filtros con muchas opciones van en un selector | acordada con Christian, 2026-12-12 |
| R-UI-16 | Filas que se leen solas: encabezado y orden | acordada con Christian, 2026-12-12 |

---

### R-UI-01 · Confirmar lo que se guarda; cancelar no guarda nada

**Por qué:** si no ve el aviso, la persona no sabe si quedó: vuelve a guardar (duplicado) o se va
sin guardar. Si cancelar deja algo a medias, aparecen registros que nadie pidió.
Fuente: Nielsen, heurísticas 1 (visibilidad del estado) y 4 (consistencia).

- **Al diseñar:** el prototipo muestra qué ve la persona después de guardar y después de cancelar.
- **Al construir:**
  1. Si la persona se queda en la pantalla: aviso en la misma pantalla, cerca de lo que hizo.
  2. Si al guardar se cierra el modal o cambia la pantalla: toast (aviso flotante unos segundos).
  3. El texto dice qué se hizo, con el dato: «Cita 1234 guardada», no «Operación exitosa».
  4. Un mismo tipo de aviso se ve y se dice igual en toda la app, con la pieza compartida; nunca un
     `alert()` del navegador.
  5. Cancelar o cerrar a mitad de un flujo no deja nada guardado a medias.
- **Se prueba:**
  - Probador: guardar y ver el aviso o el toast con el dato correcto; cancelar a mitad y comprobar
    en la base que no quedó nada (01.1–01.3, 01.5).
  - Verificador: comparar los avisos entre pantallas (01.4).

### R-UI-02 · Mostrar que algo está pasando

**Por qué:** una pantalla quieta parece colgada: la persona vuelve a pulsar y manda dos veces lo
mismo, o cree que no hay datos cuando todavía están llegando.
Fuente: Nielsen, heurística 1 · WCAG 2.2, criterio 4.1.3 (mensajes de estado).

- **Al diseñar:** cada búsqueda, carga y guardado tiene su estado «en curso» y su estado «vacío».
- **Al construir:**
  1. Buscar o cargar: indicador visible (barra, spinner o esqueleto) desde el clic hasta el
     resultado, y que se va. Nunca una pantalla en blanco sin aviso.
  2. «Buscando…» aparece solo cuando sale la petición, donde va la lista; no mientras se escribe ni
     encima de otro control.
  3. Sin resultados: un mensaje que lo dice («No hay servicios para esta fecha»), no una tabla en
     blanco ni la cabecera sola.
  4. Guardar: el botón muestra «Guardando…» y queda deshabilitado hasta la respuesta. Un gesto, una
     petición: el `submit` no dispara además un `onClick` que también guarde. Cerrar el modal o
     navegar cancela lo que quedó en vuelo.
  5. El estado se anuncia a lectores de pantalla (`role="status"` o `aria-live`).
- **Se prueba:**
  - Probador: buscar con la red lenta y ver el indicador; doble clic en Guardar y que quede un solo
    registro (02.4).
  - Verificador: el cargando que no se va, el vacío mudo y el «Buscando…» fuera de lugar
    (02.1–02.3); el doble envío se revisa en el código, porque el verificador no guarda (02.4).

### R-UI-03 · Validar lo que se escribe

**Por qué:** un dato mal escrito que pasa se vuelve un dato malo en la base; un error que no dice
cómo corregir obliga a adivinar.
Fuente: Nielsen, heurística 5 (prevención de errores) · WCAG 2.2, criterios 3.3.1 y 3.3.3 ·
OWASP, validación de entrada en el servidor.

- **Al diseñar:** cada campo tiene su tipo (número, fecha, texto), si es obligatorio y su rango.
- **Al construir:**
  1. El campo usa el tipo correcto y no acepta lo que no corresponde.
  2. El error aparece junto al campo, en palabras de la persona, y dice cómo corregir: «Ingresa
     solo números».
  3. Si algo falla, no se pierde lo que la persona ya escribió.
  4. La API valida lo mismo: la pantalla no es la única defensa.
- **Se prueba (probador):** texto donde van números, letras en una fecha, valores fuera de rango y
  obligatorios vacíos; después de cada error, lo escrito sigue ahí.

### R-UI-04 · Cada control responde y los errores se entienden

**Por qué:** un botón que no hace nada o un «500» en pantalla dejan a la persona sin saber qué hacer,
y termina llamando a soporte.
Fuente: Nielsen, heurísticas 1 y 9 (ayudar a reconocer y recuperarse de errores) · CWE-209 (no
mostrar detalles técnicos en los errores).

- **Al construir:**
  1. Los desplegables abren y muestran sus opciones; uno sin opciones explica por qué.
  2. Todo clic tiene una respuesta visible. Un botón activo que no puede hacer nada es un error, y
     cada texto se entiende.
  3. Si una consulta o un guardado falla, la pantalla lo dice con un mensaje entendible (si el
     backend manda el texto, tal cual); no se queda vacía ni cargando como si nada.
  4. Nunca texto técnico a la vista: `undefined`, `null`, `NaN`, `[object Object]`,
     `Invalid Date`, `500`, `TypeError`, un stack, o inglés en una app en español. Tampoco un
     código interno en `MAYÚSCULAS_CON_GUION_BAJO` (`CITAS_SIN_REGISTRAR`): en una lista o un
     aviso se dice en palabras («Citas sin registrar»). El código solo se ve en un detalle técnico
     pensado para soporte, junto a su texto.
- **Se prueba:**
  - Probador: abrir cada desplegable, pulsar cada botón, y guardar con un servicio vecino caído
    (04.1–04.3).
  - Verificador: botones que no hacen nada y textos que no se entienden (04.2); falla simulada de
    la consulta principal (04.3); texto técnico con la sonda (04.4), incluidos los códigos en
    mayúsculas con guion bajo.

### R-UI-05 · El espacio se usa bien

**Por qué:** el espacio mal usado esconde datos: la persona baja o adivina lo que está cortado.
Fuente: criterio de diseño visual; no hay una norma única.

- **Al construir:**
  1. Nada de altura fija o scroll propio en un panel mientras sobra espacio al lado o debajo.
  2. Ninguna columna tan angosta que parta el texto palabra por palabra porque otra se come el
     ancho.
  3. Nada cortado a medias: un botón, una columna o un texto (`Qui` en vez de `Quitar`).
  4. Proporción: ni un campo gigante para un dato corto, ni una tarjeta enorme con dos líneas, ni
     alturas desparejas entre elementos hermanos.
- **Se prueba (verificador):** en los cinco anchos, con la sonda y la captura.

### R-UI-06 · Se usa en celular y tablet

**Por qué:** si en el celular la pantalla se sale o la tabla se desplaza de lado, la persona no ve
los datos o no llega al botón.
Fuente: WCAG 2.2, criterio 1.4.10 (reflujo). Pasar tablas a tarjetas es una decisión propia, más
estricta que WCAG, que sí permite que una tabla se desplace de lado.

- **Al diseñar:** el prototipo dice cómo se ve la pantalla en celular (390) y en tablet (768 y
  1024), no solo en escritorio.
- **Al construir:**
  1. La pantalla no sale de la ventana por la derecha ni se encima al achicar.
  2. Por debajo del ancho donde una tabla ya no cabe, cada fila pasa a tarjeta (una columna en
     celular, dos en tablet) con la etiqueta de cada dato. Nunca una tabla con scroll horizontal en
     celular o tablet.
  3. Una tabla que se muestra como tabla cabe en el ancho útil. Ojo: cuando el menú lateral se abre,
     deja menos espacio que en el ancho anterior.
  4. Lista y detalle lado a lado: donde no caben, se muestra uno u otro con un botón para volver a
     la lista. Un detalle que aparece debajo, fuera de vista, es error.
  5. Pestañas, controles segmentados o filas de botones no dejan una opción a medias: se parten en
     líneas o se desplazan con una señal visible de que hay más.
  6. Ningún dato partido sin sentido: un correo se parte en la `@`; un monto, una fecha o un código
     no se parten.
  7. Ningún hueco entre tarjetas por una grilla de alto fijo.
  8. El menú lateral en celular se abre como cajón y se cierra; nunca tapa la pantalla sin salida.
- **Se prueba (verificador):** en 1920, 1366, 1024, 768 y 390, con datos que llenen las tablas. La
  que quede sin datos se anota «no probada con datos».

### R-UI-07 · Scroll y paginación

**Por qué:** un scroll dentro de otro atrapa la rueda del mouse; una lista que trae todo funciona
hoy y se vuelve lenta cuando el catálogo crece.
Fuente: WCAG 2.2, criterio 1.4.10 (sin scroll horizontal) · OWASP API4:2023 (consumo de recursos
sin tope: registros por página).

- **Al diseñar:** el spec dice qué listas pueden crecer; esas paginan en el servidor.
- **Al construir:**
  1. Ningún contenedor con scroll propio dentro de otro que también baja.
  2. Todo el contenido se puede alcanzar.
  3. La página entera nunca se desplaza de lado.
  4. Más de 50 filas llevan paginador; ninguna tabla crece sin límite.
  5. El último elemento no queda tapado por una barra o un pie fijo.
  6. La petición de una tabla o un selector lleva página y límite. Paginación, filtros y búsqueda
     viajan al servidor, aunque la pantalla muestre un paginador.
- **Se prueba (verificador):** sonda y captura (07.1–07.5); panel de red (07.6).

### R-UI-08 · Volver lleva a la pantalla de origen

**Por qué:** si volver la lleva a otra pantalla, la persona pierde el lugar y tiene que buscar de
nuevo lo que estaba mirando.
Fuente: Nielsen, heurística 3 (control y libertad del usuario) · navegación de regreso y miga de
pan.

- **Al diseñar:** el spec dice, por cada pantalla de detalle o formulario, desde qué pantallas se
  llega a ella.
- **Al construir:**
  1. El «←», la miga y el Cancelar llevan a la pantalla de la que se vino, no a una fija. Si entré
     al contrato desde la ficha del cliente, vuelvo a la ficha del cliente.
  2. El regreso nombra a dónde lleva («← CESAR ABAD», no «← Contratos» si se vino del cliente).
  3. Después de volver, el Atrás del navegador sigue hacia la anterior; nunca ida y vuelta.
  4. Después de cancelar o guardar, el Atrás del navegador no reabre el formulario: la navegación
     reemplaza el formulario en el historial.
  5. El origen no se pierde al cambiar de pestaña dentro de la ficha ni al recargar.
  6. El acceso al detalle se nota: un botón o enlace visible («Ver contrato»), no un dato en gris
     que resulta ser enlace.
- **Se prueba (verificador):** un recorrido por cada entrada distinta a la pantalla, no uno solo.

### R-UI-09 · Un dato, un lugar

**Por qué:** un dato repetido ocupa espacio y, cuando una copia cambia y la otra no, se
contradicen.
Fuente: Nielsen, heurística 8 (diseño estético y minimalista: nada redundante).

- **Al construir:**
  1. La misma fecha, monto, estado, nombre o contador no aparece en dos bloques de la vista, aunque
     cambie la redacción o el formato.
  2. Una nota o texto de ayuda no repite lo que ya dice una fila, un chip, una columna o la etiqueta.
  3. Barra superior, miga, título y regreso no repiten el mismo nombre, y el título no contradice a
     la miga.
  4. Ninguna columna repite otra (código y nombre iguales, o un tipo que ya dice el título).
  5. No hay dos botones con el mismo texto y la misma acción en la vista.
- **No cuenta:** el dato en el listado y en su ficha (son pantallas distintas); el que aparece dos
  veces porque sirve a dos acciones (el monto en la fila y prellenado en el formulario que abre); el
  placeholder que aporta un ejemplo o un formato.
- **Se prueba (verificador):** sonda y captura. Si la repetición viene de los datos (filas
  duplicadas en un catálogo), es un problema de datos, no de pantalla.

### R-UI-10 · Nada se consulta antes de pedirlo

**Por qué:** cada consulta que nadie pidió carga el servidor y hace lenta la pantalla, y crece con
cada persona conectada.
Fuente: rendimiento web (carga diferida y espera al escribir) · OWASP API4:2023.

- **Al diseñar:** el spec dice qué carga la pantalla al abrir y qué espera a que la persona lo pida.
- **Al construir:**
  1. Abrir una pantalla, un modal o una pestaña solo consulta lo que se pinta apenas abre. Las
     opciones de un selector se piden al hacer clic o al escribir; el contenido de una pestaña, al
     abrirla.
  2. Un buscador espera: desde 1 carácter, tras 1 s sin teclear, una sola petición al servidor con
     el texto y un tope (`buscar=…&limite=10`); la anterior se cancela y el texto vacío no consulta.
  3. La misma petición no sale dos veces por un gesto, ni una por fila, ni se pide un catálogo solo
     para pintar un nombre que ya venía en otra respuesta.
  4. Un catálogo que casi no cambia no se vuelve a pedir al reabrir el modal o al volver a la
     pestaña del navegador.
  5. Lo pesado espera: modales, pestañas y rutas que no se abrieron no bajan su código al entrar
     (carga diferida), ni las imágenes fuera de la vista.
- **Se prueba (verificador):** panel de red al entrar, al abrir sin tocar, al buscar y al reabrir.

### R-UI-11 · Cada acción dice qué hace

**Por qué:** un ícono solo obliga a pulsar para averiguar qué hace; la persona desactiva cuando
quería editar, y el lector de pantalla anuncia «botón» sin nombre.
Fuente: Nielsen, heurística 6 (reconocer antes que recordar) · WCAG 2.2, criterios 1.1.1 y 4.1.2.

- **Al diseñar:** cada botón de solo ícono lleva su texto (verbo + objeto: «Editar el producto»).
- **Al construir:**
  1. Todo botón o enlace de solo ícono tiene tooltip y nombre accesible con el mismo texto.
  2. El tooltip sale de la pieza compartida del proyecto; nunca `title` nativo ni uno armado a mano.
  3. Mismo lugar y misma demora en toda la app; no tapa el control ni se queda pegado.
  4. El botón con texto visible no repite ese texto en un tooltip.
- **Se prueba:** el verificador pasa el mouse por cada ícono y comprueba que el tooltip aparece, se
  lee y se va; la guardia del repo rechaza `title` o tooltips fuera de la pieza.

### R-UI-12 · Una pieza compartida por cada cosa que se repite

**Por qué:** una copia hecha a mano se ve distinta y se arregla aparte; la persona deja de
reconocer los botones, avisos y cargas, y el arreglo que no llegó a la copia queda roto.
Fuente: Nielsen, heurística 4 (consistencia y estándares) · DRY.

- **Al diseñar:** el prototipo usa las piezas del proyecto (botón, aviso, toast, carga, tabla,
  tooltip, diálogo); lo que no existe se marca «pieza nueva» y se diseña una vez.
- **Al construir:**
  1. Antes de escribir un botón, aviso, toast, indicador de carga, tabla, tooltip o diálogo, se
     busca la pieza compartida y se usa esa.
  2. Si falta una variante, se agrega a la pieza compartida, no a la pantalla.
  3. La pantalla solo pone posición y márgenes; color, tamaño, ícono y texto los pone la pieza.
  4. Donde la regla se puede detectar en el código, hay una guardia que falla en las pruebas.
- **Se prueba:** guardias del repo en cada `npm test`; el verificador compara la misma pieza entre
  pantallas; la revisión del PR busca copias.

### R-UI-13 · El Excel sale listo para usar

**Por qué:** quien descarga el Excel lo usa para sumar, filtrar o mandarlo; un volcado plano lo
obliga a acomodarlo cada vez, un código o un monto mal tipado se pierde o no suma, y un archivo
llamado `descarga (3).xlsx` o `Juan%20P%C3%A9rez` no se encuentra después.
Fuente: Nielsen, heurísticas 2 (lenguaje del usuario), 4 (consistencia) y 8 (diseño estético).

- **Al diseñar:** el spec lista las columnas en orden, con su nombre para la persona y su tipo
  (texto, número, monto, fecha), dice que exporta lo mismo que filtra la pantalla y cómo se llama
  el archivo.
- **Al construir:**
  1. Encabezado en negrita y fijo al bajar, con filtro en cada columna.
  2. Ancho de cada columna según su contenido; nada cortado ni «#####».
  3. Montos como número con dos decimales y moneda; fechas como fecha; códigos y documentos
     como texto (no pierden ceros).
  4. Exporta exactamente los filtros de la pantalla, sin paginar.
  5. Colores del sistema: el encabezado con el color principal de la marca y el texto en blanco,
     bordes suaves; el color de una fila o celda significa lo mismo que en la pantalla (por
     ejemplo, anulado en rojo). Ningún color suelto que la app no use.
  6. El archivo se descarga con un nombre legible que dice qué es y de cuándo, en español y sin
     códigos raros: `productos-2026-12-10.xlsx`, `comprobantes-diciembre-2026.xlsx`. Nunca
     `download.xlsx`, un id, un UUID ni el texto escapado (`%20`, `%C3%A9`). Lo fija el
     servidor en la cabecera de la descarga, con tildes bien escritas.
  7. Se arma con la pieza compartida del proyecto.
- **Se prueba (probador):** descarga con un filtro puesto; el archivo baja con su nombre legible;
  ábrelo y comprueba encabezado con los colores del sistema, anchos, que los montos sumen, que los
  códigos conserven ceros y que las filas coincidan con la pantalla.

### R-UI-14 · Sin textos de ayuda que nadie pidió

**Por qué:** quien usa la pantalla conoce su negocio; una línea gris que le explica lo que ya sabe
es lectura obligada que no aporta. Cuando todas las etiquetas traen nota, la persona deja de
leerlas y se salta la única que importaba, y el formulario se alarga y parece difícil.
Fuente: Nielsen, heurística 8 (diseño estético y minimalista) · carga cognitiva.

- **Al diseñar:** el prototipo no lleva notas bajo los campos ni párrafos explicativos en las
  secciones. Si un dato no se entiende con su nombre, primero se cambia el nombre.
- **Al construir:**
  1. Ninguna línea ni párrafo de ayuda bajo una etiqueta, un campo, una sección o un formulario
     que explique qué es, por qué existe, qué hace el sistema por dentro o un ejemplo de negocio.
  2. Si el nombre y el placeholder no bastan, se cambia el nombre; no se agrega una nota.
  3. En el peor de los casos, lo que de verdad necesita explicación va detrás de un ícono de
     información junto a la etiqueta, que la muestra al pasar el mouse o al pulsarlo, con la pieza
     compartida de tooltip (R-UI-11, R-UI-12). Nunca a la vista.
  4. Se quedan: el error del campo (R-UI-03), el contador de caracteres, la unidad o el formato
     que no se adivina, y el aviso de una consecuencia que no se deshace.
- **Se prueba:** el verificador marca todo texto chico en gris bajo un campo o una sección; la
  revisión del PR busca notas de ayuda nuevas en formularios.

### R-UI-15 · Filtros con muchas opciones van en un selector

**Por qué:** una fila de siete u ocho botones ocupa todo el ancho, se parte en dos o tres líneas y
empuja la lista hacia abajo; la persona tiene que recorrer todos para encontrar el suyo. Pasado un
puñado de opciones, un selector las guarda en un solo control y deja a la vista lo que importa.
Fuente: Nielsen Norman Group, listas desplegables frente a botones de opción · Nielsen,
heurística 8 (diseño estético y minimalista).

- **Al diseñar:** por cada filtro se cuenta cuántas opciones tiene, «Todos» incluido, y si se
  puede elegir una o varias.
- **Al construir:**
  1. Hasta 5 opciones, botones (pastillas o segmentos) en una sola fila.
  2. Más de 5, o una lista que crece con los datos: un selector con su etiqueta a la vista
     («Estado: Todos ▾»). Si hay que poder elegir varias a la vez, un selector múltiple, nunca
     una fila de casillas o botones.
  3. Un filtro de sí o no (`Con alerta`, `Solo con captcha`) es un botón que se prende y se apaga,
     no una opción dentro del selector.
  4. El selector elegido se distingue a simple vista del que está en «Todos».
  5. Se arma con la pieza compartida del proyecto (R-UI-12).
- **Se prueba (verificador):** cuenta los botones de cada grupo de filtro en la captura; un grupo
  de más de 5 es hallazgo.

### R-UI-16 · Filas que se leen solas: encabezado y orden

**Por qué:** una lista sin encabezado obliga a adivinar qué es cada número («36 min 18 s» ¿es la
espera, la duración, cuánto falta?), y cuando el dato que identifica la fila va escondido en la
mitad de una línea gris, hay que leer fila por fila para encontrar la que se busca.
Fuente: Nielsen, heurísticas 4 (consistencia) y 6 (reconocer antes que recordar).

- **Al diseñar:** por cada lista se decide qué dato identifica la fila (la nave, el cliente, el
  número de contrato) y el orden de las columnas, de lo que identifica a lo que acompaña.
- **Al construir:**
  1. Toda lista con columnas lleva encabezado en cada columna. Si en celular la fila pasa a
     tarjeta, el encabezado se va y cada número que no se entiende solo lleva su palabra
     («Duró 36 min»).
  2. El dato que identifica la fila va primero después del estado, y resaltado (negrita); lo que
     lo acompaña (código, manifiesto) va al lado o debajo, más tenue.
  3. Un número sin unidad ni encabezado no se muestra.
  4. No se repite en cada fila un dato que es igual en casi todas («intento 1»): se muestra solo
     cuando cambia algo (desde el segundo intento).
  5. El motivo de una falla va bajo el estado y en palabras (R-UI-04.4).
- **Se prueba (verificador):** la captura de cada lista en escritorio muestra el encabezado; en
  celular, ningún número suelto sin su palabra.
