---
name: reglas-backend
description: >
  Reglas de backend del flujo SDLC, en un solo lugar: hoy, que todo archivo que se guarda (captura,
  foto, PDF, imagen) tenga un tamaño máximo revisado al guardarlo. Úsala al escribir el spec de un
  cambio que guarda o sirve archivos o binarios, y al escribir o revisar código de backend o de
  robots que guarda un archivo en disco, en la base o en un almacén. spiderman-sdlc-probador y la
  revisión del PR verifican estas mismas reglas por su número (R-BACK-xx).
---

# Reglas de backend

Una regla vive aquí y en ningún otro lado. Construir la aplica; el probador y la revisión del PR la
comprueban citando su número. Si aparece algo que no está aquí, no se agrega directo: va a
`venom-skill`, y entra solo si Christian lo entiende y lo aprueba.

Cada regla dice por qué importa, qué se decide al diseñar, qué se hace al construir y cómo se
prueba. Si el repositorio tiene anexo en [references/](references/), ahí está cómo se cumple cada
regla en ese código.

## Índice

| Regla | Qué pide | Origen |
|---|---|---|
| R-BACK-01 | Todo archivo que se guarda tiene un tamaño máximo | captura de VBS que no cargaba en el TMS, aprobada por Christian 2026-12-10 |

---

### R-BACK-01 · Todo archivo que se guarda tiene un tamaño máximo

**Por qué:** un archivo grande (captura, foto, PDF) se guarda sin problema, pero después no se
puede mostrar: la descarga tarda más que la espera de la pantalla y falla siempre para ese caso.
Fuente: CWE-770 · OWASP API4:2023.

- **Al diseñar:** el spec dice el tamaño máximo de cada tipo de archivo que se guarda, y la espera
  de quien lo lee, que alcanza para ese tamaño por la conexión más lenta.
- **Al construir:**
  1. El tamaño se revisa al guardar, no al leer.
  2. Si pasa el máximo, se achica (comprimir, bajar la escala o los colores, recortar a lo útil)
     sin cambiar el formato que espera quien lo lee.
  3. Si no se puede achicar, se guarda igual y queda registrado; la operación no se cae por eso.
  4. Si quien lo pide es otro sistema, lo que nunca cambia se guarda en caché al leerlo.
- **Se prueba:** una prueba de unidad con un archivo más grande que el máximo comprueba que queda
  bajo el máximo; la revisión del PR busca cada lugar nuevo donde se guarda un archivo.
