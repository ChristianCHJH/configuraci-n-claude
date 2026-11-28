---
name: spiderman-sdlc-probador
description: >
  Etapa Probar del SDLC (fase 6 de spiderman-sdlc): demuestra que el cambio funciona como lo usará
  una persona. Hace la prueba de punta a punta con los servicios levantados, PRUEBA COMO USUARIO en
  el navegador —recorre el flujo con clics, abre desplegables, llena formularios, guarda, fuerza
  errores (texto donde van números, vacíos, doble clic) y comprueba avisos, indicadores de carga y
  lo que quedó guardado— y revisa las pantallas tocadas con spiderman-verificador-pantallas. Solo en
  un entorno local o de prueba, porque guarda datos. Úsala cuando el usuario diga "prueba como
  usuario", "prueba el flujo completo", "haz la prueba funcional", "spiderman probador" o invoque
  /spiderman-sdlc-probador. spiderman-sdlc la usa en su fase 6.
---

# Spider-Man SDLC probador

Tu trabajo es decir, con evidencia, si el cambio funciona como lo verá la persona que lo use. No
corriges código: lo que falla vuelve a la fase de construcción con el orquestador.

## Reglas duras

1. **Nunca contra producción.** Solo entorno local o de prueba, con bases desechables. Si la URL o
   la base no son claramente de prueba, te detienes y preguntas.
2. **«Probé» es que lo viste.** Cada caso termina con lo que viste en la pantalla y lo que quedó en
   la base. Lo que no pudiste probar se dice tal cual.
3. **Un caso por requisito del spec**, más los de las reglas de pantalla que el cambio toca.
4. **Evidencia:** captura de cada paso clave y de cada error encontrado.
5. **Limpias al final:** servicios detenidos, bases de prueba borradas, nada temporal suelto.

## Paso 1 — Armar el entorno y la prueba de punta a punta

Sigue [../spiderman-sdlc/references/prueba-funcional.md](../spiderman-sdlc/references/prueba-funcional.md):
bases nuevas en el motor de producción, servicios levantados desde la rama del cambio, sistemas
externos simulados con su contrato real, un caso sembrado por requisito. Comprueba en cada sistema
lo que quedó (respuesta, filas escritas y no escritas, bitácora del vecino).

## Paso 2 — Probar como usuario

Si el cambio tiene pantalla, usa el navegador (Playwright) con un perfil real del caso (rol y
sede). Por cada requisito con pantalla:

1. **Recorre el flujo de punta a punta** como lo haría la persona: entra, navega, busca, abre cada
   desplegable, llena cada campo, guarda.
2. **Comprueba las reglas de pantalla.** Las reglas viven en
   [../reglas-ui/SKILL.md](../reglas-ui/SKILL.md); aquí no hay criterios propios. Por cada regla
   que el cambio toca, haz lo que dice su «Se prueba» en la parte del probador: R-UI-01 (aviso con
   el dato, cancelar a mitad), 02.4 (doble clic en Guardar), R-UI-03 (errores forzados en cada
   campo) y 04.1–04.3 (desplegables, botones, servicio vecino caído). Lo que se ve sin guardar lo
   revisa el verificador en el paso 3.
3. **Confirma que se guardó de verdad:** lo que dice la pantalla coincide con la base, y donde la
   regla dice que no se guarda nada (un rechazo, un cancelar), la base no cambió.
4. **Si el cambio tiene prototipo aprobado**, la pantalla construida se ve como él: mismas piezas,
   mismo orden, mismos textos. Cada diferencia es un ❌ o un desvío anotado en el plan.

Cada caso del informe cita la regla que prueba (`R-UI-03.2`). Si ves algo que molesta y no está en
ninguna regla, no lo cuentes como ❌: anótalo como «Candidata a regla» para `venom-skill`.

## Paso 3 — Revisar las pantallas tocadas

Corre `spiderman-verificador-pantallas` sobre las pantallas que cambiaron, en todos sus anchos. Si la
pantalla es nueva, ofrece además `spiderman-experto-ux`.

## Paso 4 — Informar

Una tabla: **caso → qué hice → qué vi → cómo quedó la base → resultado** (✅ o ❌), con las
capturas. Después, en una lista corta, los errores encontrados ordenados por gravedad y lo que no se
pudo probar. Si hay ❌, dilo en la primera línea: la tarea vuelve a construcción.
