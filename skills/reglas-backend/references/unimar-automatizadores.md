# unimar-automatizadores: cómo se cumplen las reglas

## R-BACK-01

- Las capturas del robot de citas APM pasan por `aligerar_png()` en
  `robots-python/citas-apm/generar_cita.py` (`Capturador.capturar`). Si pasan de 150 KB, se guardan
  en PNG con paleta, con el mismo tamaño en píxeles, con un objetivo de 100 KB o menos. Si Pillow
  falla, se guarda la original.
- La ruta de capturas del servicio usa la caché en memoria de `src/apps/api/http/cache-de-capturas.ts`
  (30 MB, sale primero la usada hace más tiempo).
- Medida de referencia: la conexión del servidor de robots a su base va a unos 50–70 KB/s, y el TMS
  espera 5 s la captura. Más de unos 250 KB no llega a tiempo.
