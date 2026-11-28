---
name: reglas-ui
description: >
  Reglas de interacción de pantallas para el flujo SDLC: confirmar cada acción que guarda (aviso en
  la pantalla, o toast si la pantalla o el modal se cierran), mostrar que algo está cargando,
  validar lo que se escribe con mensajes claros y que cada control responda. Úsala al diseñar o
  prototipar una pantalla, al escribir el spec de un cambio que tiene pantalla, y al escribir o
  revisar código de frontend que guarda, busca, lista o valida datos. spiderman-sdlc-probador la
  usa como lista de chequeo al probar como usuario.
---

# Reglas de pantalla

Cuatro reglas que toda pantalla cumple. Cada una dice qué se decide al diseñar, qué se hace al
construir y cómo se prueba. Si el proyecto ya tiene un componente para avisos, carga o errores, se
usa ese: no se inventa otro.

### R-UI-01 · Confirmar cada acción que guarda

Fuente: visibilidad del estado del sistema (Nielsen, heurística 1).

- **Al diseñar:** el prototipo muestra qué ve la persona después de guardar.
- **Al construir:**
  - Si la persona **se queda en la pantalla**: aviso en la misma pantalla, cerca de lo que hizo.
  - Si al guardar **se cierra el modal o cambia la pantalla**: toast (aviso flotante unos segundos),
    porque un aviso dentro del modal desaparecería con él.
  - El texto dice qué se hizo, con el dato: «Cita 1234 guardada», no «Operación exitosa».
- **Se prueba:** guardar y ver el aviso o el toast con el dato correcto.

### R-UI-02 · Mostrar que algo está pasando

Fuente: Nielsen, heurística 1 · WCAG 2.2, criterio 4.1.3 (mensajes de estado).

- **Al diseñar:** cada búsqueda, carga y guardado tiene su estado «en curso» y su estado «vacío».
- **Al construir:**
  - Buscar o cargar: indicador visible (barra, spinner o esqueleto) desde el clic hasta el resultado.
  - Guardar: el botón muestra «Guardando…» y queda deshabilitado hasta la respuesta. Así no hay
    doble envío.
  - Sin resultados: un mensaje que lo dice («Sin resultados para "ABC"»), no una tabla en blanco.
  - El estado se anuncia a lectores de pantalla (`role="status"` o `aria-live`).
- **Se prueba:** buscar con la red lenta y ver el indicador; dar doble clic en Guardar y que salga
  un solo registro.

### R-UI-03 · Validar lo que se escribe

Fuente: prevención de errores (Nielsen, heurística 5) · WCAG 2.2, criterios 3.3.1 y 3.3.3 · OWASP,
validación de entrada en el servidor.

- **Al diseñar:** cada campo tiene su tipo (número, fecha, texto), si es obligatorio y su rango.
- **Al construir:**
  - El campo usa el tipo correcto y no acepta lo que no corresponde.
  - El error aparece junto al campo, en lenguaje de la persona, y dice cómo corregir: «Ingresa solo
    números».
  - Si falla, no se pierde lo que la persona ya escribió.
  - La API valida lo mismo: la pantalla no es la única defensa.
- **Se prueba:** escribir texto donde van números, dejar vacíos los obligatorios, salirse del rango.

### R-UI-04 · Cada control responde

Fuente: visibilidad del estado del sistema (Nielsen, heurística 1) · corrección funcional.

- **Al construir:**
  - Los desplegables abren y muestran sus opciones; uno sin opciones explica por qué.
  - Todo clic tiene una respuesta visible: un botón que no hace nada es un error.
  - Un error del servidor se muestra con un mensaje entendible (si el backend manda el texto, tal
    cual), nunca un código técnico ni un stack.
- **Se prueba:** abrir cada desplegable, pulsar cada botón, provocar un error del servidor.
