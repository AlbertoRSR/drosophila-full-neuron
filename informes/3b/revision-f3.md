# Revisión del resultado de la Fase 3 (torneo), con datos y trazas · revisor · 2026-12-04 23:07

*Sobre `informes/3b/resultado-f3.md` y `banco/registros/m3b/eleccion_anexo_M3B37_202612042205.json` (M3B-37).*

## Veredicto: **OK REVISOR fase 3**: el resultado oficial («ningún candidato cumple MISION §2.6») y el anexo están respaldados

**1. Comparabilidad** (el atajo de `elegir.js` con «juguete»):
- He pasado `huellas.comparables` sobre las **318 fuentes**. Tal cual, falla **solo** por `modelos/full-C2/registro.json`, sin guardar en el momento de las corridas (los otros «sucios» son el diario, el índice y el chat, que no son código).
- Quitando ese archivo, que es de C2 y no lo carga ninguna corrida del torneo: **comparables, una sola máquina (servercasa), mismo banco y mismas opciones, semillas 121–140.**
- El atajo es **aceptable porque está escrito** en el JSON y en `resultado-f3.md` §54.
- Para la próxima: que `elegir.js` admita una lista explícita de archivos «sucios» ajenos, en vez de saltarse todas las huellas.

**2. Las trazas** (las he dibujado yo desde los brutos, semilla 121, B-3c-5977, encima de la 3C y de sus disparos):
- **full-B-sinJ4:** callada antes; una ráfaga de unos 13 disparos en el primer medio segundo; después, silencio y una meseta unos 5 mV más baja que la de la 3C. Es la «ráfaga y silencio» que **R7 FALLA**. La 3C reparte sus disparos hasta el final.
- **full-C:** no reposa. Salta entre unos −55 y −25 mV antes y durante el escalón, con disparos sueltos (**R3, R7 y R9 FALLA**; V antes no fiel en 10/20).
- **full-A2:** un disparo al arrancar y una meseta plana pegada a la de la 3C, sin más disparos (**R7 FALLA**; en la red, J6/A1/A2r/A2g FALLA).
- **Lo que dice la tabla se ve en las trazas.**

**3. Recálculo desde el bruto** (full-B-sinJ4, semilla 121): 0 disparos antes, R4 = 13, 0 en la segunda mitad, R9 = 2,175 Hz. **Idéntico** a `rasgos_full-B-sinJ4_202612042203.json`.

**4.** `resultado-f3.md` recoge mi condición del recuento **tal cual** («B = 10 con VT dentro del rango de Wang; B = 6 si sale») y la hora a la que se fijó el margen (23:03, tras los brutos de las 22:48).

**5. Lectura (abogado del diablo):**
- el anexo dice que full-B-sinJ4 es el «más cercano» y gana todos los pares. Eso no lo convierte en buen modelo: **falla la puerta en B, A y R**;
- su forma de disparar (ráfaga inicial y silencio) contradice lo más característico de la 3C;
- **ningún candidato reproduce la Full.** El informe final tiene que decirlo con la frase acotada y con la lista de datos que lo decidirían.
