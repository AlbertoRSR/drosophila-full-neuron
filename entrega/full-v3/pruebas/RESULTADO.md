# Pruebas de la entrega v3 (técnico, 03/12/2026; MISION §2.3.6)

Candidato final `f2r_0_g45` (M3-16). Todas corridas en servercasa con `banco/turno.sh … REMOTO=0`. Ninguna es ciencia: no gastan presupuesto.

| Prueba | Cómo | Resultado |
|---|---|---|
| Igualdad con la copia (modo equipo) | `pruebas/igualdad_copia.js CANDIDATO_EQUIPO=candidatos/f2r_0_g45` | **IGUAL bit a bit** (tabla, pasivo y traza en red, 3C y Salman); escribe `huellas_esperadas.json` |
| Igualdad, carpeta SUELTA (copiada fuera del equipo) | `igualdad_copia.js` en modo suelta | **IGUAL bit a bit** con `huellas_esperadas.json` |
| Reproducir una semilla de la RED, desde la carpeta suelta | `pruebas/reproducir.js MODO=red REF=banco/resultados/integrar_f2r_0_g45_o1000_s101_comprobar_20261203-214555-723b62.json` (la Full, del `nucleo/` suelto) | **IGUAL bit a bit** (disparos de las Full, histogramas, poblaciones, V de la 7178) frente a la corrida de la Fase 3, hecha en el PC |
| Reproducir una semilla de la 3C (B-fiel, corriente 100 pA, 3 s), desde la carpeta suelta | `pruebas/reproducir.js MODO=bfiel REF=…_SEMILLA0101-SEMILLAS5_20261203-211617-b7dc58.json SEMILLA_REP=101` | **distinta del guardado en el PC** desde la escala del ruido (2,1856875481267464 frente a 2,1856875481267974 nS) |
| …separar copia y máquina | la misma B-fiel con `candidatos/f2r_0_g45` del equipo, en servercasa | **IGUAL bit a bit a la de la carpeta suelta** (ruido, calibración, sin ruido y todos los campos de la semilla 101) |
| Reproducir la misma semilla de la 3C (B-fiel, corriente 100 pA, 3 s) **en el PC**, con el código de `entrega/full-v3/nucleo/` (en el espejo del PC) | trabajo `20261203-223833-0b1bdb`: `pruebas/reproducir.js MODO=bfiel REF=…_SEMILLA0101-SEMILLAS5_20261203-211617-b7dc58.json SEMILLA_REP=101` (salida `banco/resultados/f2c_bfiel_full-v3_corriente_i100_dur3_montaje_opc-sha065ca17ff4_reproducir-bfiel-mx82u1bo.json`) | **IGUAL bit a bit** con el guardado: los 51 campos de la semilla 101, el ruido, sin ruido, sin sodio y el pasivo (comprobado por el banco campo a campo). Vale como igualdad de la entrega en la misma máquina |

**Conclusión.** La entrega funciona sola y es la misma Full que la del equipo, bit a bit. La diferencia con el guardado de B-fiel es de **máquina**, no de la entrega: el PC (Electron en Windows) y servercasa (Node 22 en Linux) dan distinta la última cifra de log/cos en el ruido de Box-Muller de B-fiel. La red sale igual en las dos máquinas. Consecuencia (condición 1 del revisor, trabajador local): **no se mezclan máquinas en ninguna comparación de B-fiel**.

**Reproducibilidad entre máquinas (revisor, informes/m3-revision-trabajador.md):** B-fiel (y A3-n, que usa el mismo ruido) **no es reproducible bit a bit en otra máquina**; la red sí. Por qué: su ruido sináptico se genera con Box-Muller (`Math.log` y `Math.cos`), y esas funciones no dan la misma última cifra en el PC de Alberto (Electron en Windows) que en servercasa (Node 22 en Linux). Una semilla guardada de B-fiel se reproduce bit a bit **en la máquina donde se corrió**.
