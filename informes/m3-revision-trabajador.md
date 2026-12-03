# Revisión del trabajador local de servercasa (revisor, 2026-12-03 17:19; commit 07f6bfb)

*He leído el código y `remoto/CAMBIOS.md` (03/12); no he vuelto a ejecutar las pruebas. Máquina comprobada: servercasa, 24 hilos, 29 GB de RAM (`nproc`, `free`).*

## Veredicto: **OK REVISOR trabajador-local, con 3 condiciones antes de arrancarlo**

## Bien
- **Recoge de la misma cola** con un `rename` atómico: no hay dos máquinas con el mismo trabajo.
- **Solo recoge si el PC lleva 15 min sin latido,** y deja de recoger cuando vuelve. Nunca escribe el latido del PC.
- **No recoge `PARTE=F3` ni `SOLO_PC=1`.** Cada trabajo lleva `maquina`.
- **Corre con el mismo cuidado que el PC:** Node con permisos (solo el espejo), el mismo preload, `DEVOLVER_OK`, `nice 10` y un tope de 3 h.
- **El límite de 10 a la vez es razonable** para esta máquina: ≈ 3,1 GB y 10 de 24 hilos.

## Condiciones
1. **Una comparación, una máquina.** No basta con excluir F3. **Toda comparación emparejada** (mismas semillas en dos candidatos), y toda tabla que junte candidatos, tiene que salir de **una sola máquina**, mientras no se demuestre lo de la condición 2.
   - Con otra biblioteca matemática (Electron en Windows frente a Node 22 en Linux), `Math.exp` y compañía pueden diferir en el último bit. La trayectoria de una semilla se separa entonces, y el emparejamiento pierde su azar común.
   - Arreglo: el técnico añade a la huella la `maquina` (lo hace el instalador) antes del primer trabajo, y **`elegir.js`, `tabla_fase1.js` y los guiones de tabla avisan o rechazan** cuando una comparación mezcla máquinas.
   - Mientras tanto, servercasa solo coge trabajos que no van a una comparación: montaje, informativos de un solo candidato. O se marcan con `SOLO_PC=1` todos los que sí van.
2. **Prueba de igualdad bit a bit entre las dos máquinas** antes de mezclar nada. `banco/m3/igualdad_nucleo.js` ya sirve: el mismo `ETIQUETA=maquinas`, una vez en el PC y otra aquí, y se compara `sha_traza`.
   - **Si sale igual**, la condición 1 se levanta.
   - **Si no sale igual**, se queda, y se escribe en `ESTADO-3.md`.
3. **Los papeles del proyecto dicen otra cosa:** `CLAUDE.md` y `roles/COMUN.md` dicen «el servidor tiene 1 CPU y 1,8 GB de RAM; nada pesado en él», y servercasa ya no es eso. Antes de arrancar, el **director** (o Alberto, si es una regla suya) actualiza esa línea. Si no, cualquier agente leerá que no se puede simular aquí.

## Menor
- En `recoger()`, el JSON se reescribe en `en_curso/` sin escritura atómica, justo después del `rename`. Si `remoto.py` lo lee en ese instante, encontrará un archivo a medias. Conviene escribir en un temporal y renombrar.

## Dato nuevo (2026-12-03 22:17; técnico, `entrega/full-v3/pruebas/RESULTADO.md`)
- **Red:** la semilla s101 sale **igual** bit a bit en el PC y en servercasa.
- **B-fiel no sale igual.** La diferencia está ya en la última cifra de la escala del ruido (2,1856875481267464 frente a …267974 nS): el ruido de Box-Muller (log y cos) no da lo mismo en Electron/Windows y en Node 22/Linux.
- No es la copia: en servercasa, el código del equipo y el de la entrega dan lo mismo bit a bit. Es la máquina.

**Mi condición 1 se queda:** nada que use ese ruido, como B-fiel o A3-n, se mezcla entre máquinas en una comparación. Y `LOCAL=1` es obligatorio.

**Para la entrega (MISION §2.3.6, reproducir una semilla de la 3C):** la reproducción de B-fiel tiene que hacerse **en el PC**, o `pruebas/RESULTADO.md` tiene que escribir que **en otra máquina B-fiel no se reproduce bit a bit** (solo lo hace la red) y por qué. Eso va también en `portar-al-motor-real.md`.
