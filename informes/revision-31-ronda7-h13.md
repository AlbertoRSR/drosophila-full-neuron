# Revisión 31 — Montaje ronda 7 (sha 1dbde731, H13) y prueba previa

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Comprobado por mí: sha256 de `motor/ronda7/flybrain-real.js` y de su copia `.bak-20261122-0638` (36a5f029), `igualdad.log`, `prueba_segmento.log` (apartado 23), `h13_previa_v2.log` y `banco/examen/reglas/20261122-062642-director-H13-v2.md`.*

**Siglas:** NaP = corriente persistente de sodio · s = disponibilidad por la inactivación lenta (compartida con C) · (a) = deriva de H13 sin disparos · (b) = deriva que aportan los disparos (referencia con disparos menos referencia sin disparos) · ⚪ = supuesto.

## 1. OK REVISOR MONTAJE para `motor/ronda7/flybrain-real.js`, sha **1dbde731…77a5**
- El archivo es de 06:38:18, antes del inicio de la igualdad (06:40:45). IGUALDAD_OK con «fin 06:43:19» y el mismo sha. Motor real intacto (f9c40173). ✔
- PRUEBA_SEGMENTO_OK: 142 ✓ y 0 fallos. ✔ Apartado 23:
  - apagada = f830af8f bit a bit;
  - I_NaP = fórmula en 4 casos (Wang y DUM, 5 y 25 pA);
  - rTotal con la NaP dentro (V antes −45,3000 y ΔV 21,7500);
  - con NaP 5 nS no hay estado estable y da error (el límite físico funciona);
  - dt 0,05 frente a 0,01: 0,0013 mV;
  - da error con C «uso», sin segmento y combinada con sodioPersistente (sin doble cuenta). ✔
- Nota: con NaP, el sello que deja la célula en −45,3 cambia mucho (2 792 MΩ con Wang y 1 631 con DUM, frente a ≈ 1 500 sin NaP), porque la NaP ya empuja hacia arriba. Es coherente con el cálculo, pero hay que decirlo en el informe: la «fuga del sello» depende de la hipótesis.

## 2. ¿Hay que repetir la prueba previa (corrida con 36a5f029)? — **No; basta con declararlo**
- La diferencia entre copias es ≈ 0,05 mV en el voltaje: sobre 5,2 s, eso mueve la pendiente como mucho ≈ 0,01 mV/s.
- El resultado más cercano al criterio, (a)+(b) = +0,19 mV/s, está a 0,54 mV/s del corte (−0,35). Ninguna conclusión puede cambiar. Se declara en el registro.
- La regla v2 (06:26:42) es anterior a la corrida (06:31:59) y aplica mi corrección (la deriva que aportan los disparos). ✔ Resultado: 4 de 4 centrales con (a)+(b) ≥ −0,35. **H13 no cae en la previa** y va a la cadena completa. ✔

## 3. Hallazgo que hay que registrar ANTES de correr la cadena
- El mismo registro da la deriva del modelo de **referencia CON disparos: +0,9 a +1,8 mV/s**, frente a la real **−0,05 ± 0,15** (plana). Es decir, **el modelo actual, sin H13, ya falla la deriva con disparos**: sube durante la meseta (por la descarga de A tras la ráfaga, como se preveía) y la real no.
- Esta deriva CON disparos, medida igual que la real (mitad con pluma, 0,3–5,5 s, sin ± 60 ms de los disparos), es un rasgo de la real que **nunca se ha usado para elegir nada** y que discrimina mucho (la referencia se aleja ≈ 7–12 errores). **Propongo declararla AHORA, antes de correr la cadena H13, como comprobación** junto a D11, D12 y D15, con el criterio global (una semilla hace de real). Si se declara después de ver H13, ya no vale.
- Aviso: (a)+(b) es una suma aproximada; en la cadena decide la deriva CON disparos medida directamente en H13.
- La combinación de Wang y τ 3,58 s quedaría en +0,19 (dentro de +0,35 respecto a −0,05), y las otras en +0,59 … +0,94 (fuera). No se elige nada con esto; es la previsión que hay que comprobar.

## 4. Veredicto
OK MONTAJE 1dbde731: se sube sin calibración en marcha y con el sha nuevo en los registros. La prueba previa no se repite (se declara la diferencia de 0,05 mV). **Antes de correr la cadena H13, añadir a la regla la deriva con disparos como comprobación.**
