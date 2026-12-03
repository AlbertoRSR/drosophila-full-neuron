# Revisión 29 — Montaje ronda 6 (sha f830af8f: sodio persistente P, bomba en pA)

*Revisor del Equipo Full, 22/11/2026. Solo lectura. Comprobado por mí: sha256 de `motor/ronda6/flybrain-real.js`, `motor/ronda6/igualdad.log`, `motor/ronda6/prueba_segmento.log` (apartado 22), `informes/f-c-suelo.md` e `informes/h12-motor.md`.*

**Siglas:** P = fracción de sodio persistente · h / s = disponibilidad por la inactivación rápida / lenta · D = bomba de sodio-potasio · R = resistencia · ⚪ = supuesto.

## 1. OK REVISOR MONTAJE para `motor/ronda6/flybrain-real.js`, sha **f830af8f…92ca**
- El archivo es de 03:28:07, antes del inicio de la igualdad (03:35:19). IGUALDAD_OK (red incluida), con «fin 03:38:28» y el mismo sha. Motor real intacto (f9c40173). ✔
- PRUEBA_SEGMENTO_OK: 130 ✓ y 0 fallos. ✔ Apartado 22:
  - sin P, idéntico bit a bit a 2a173a72 (con C, D y F);
  - F con pF 0,10 = P 0,10 con F sin suelo, salvo redondeo (3e-8 mV);
  - la subida del umbral a −47,25 mV coincide con la fórmula en las 8 combinaciones de P × curva (Wang y DUM);
  - h·s no cambia con P (la entrada y la recuperación quedan intactas);
  - `C.suelo` y «P con F.p 0,1» dan error, así que el sodio persistente se cuenta UNA vez;
  - la bomba en pA cumple su fórmula con R 300/630/1200 y coincide con gamma 0,07 mV a R 630. ✔
- **Esto cierra el punto 6 de la regla H12 v3 FINAL** (la persistente no se cuenta dos veces): A = P + (1 − P)·h·s. ✔ Que conste lo que avisa el técnico: con P, el suelo de F pasa a ser P, así que al mover P cambia también lo que hace F. No es un mando nuevo, porque el umbral y A se recalibran por combinación, pero la «V1» de H12 ya no es exactamente la V1 de antes (pF 0,10 fijo): hay que decirlo así.

## 2. Conversión de la bomba (mV por disparo de la Full → pA) con la R pasiva de `b.rTotal` de cada escalón — **APROBADA, con una precisión**
- El margen (0,03–5 mV por disparo) es un efecto sobre la membrana de la Full. Pasarlo a corriente con la R de la célula de cada hipótesis de escalón (749/600/501 MΩ a 40/50/60 pA) mantiene constante el «mV por disparo» en las tres. Es coherente con R × I fijo. ✔
- Precisión: el «mV por disparo» de una célula de dos partes es corriente × su R de entrada (la de cuerda, 768/613/510, que incluye E), no la pasiva. La diferencia es del 2 %, irrelevante en un margen de dos órdenes de magnitud. Basta con declarar cuál se usa. Con el sello puesto (3C), el efecto visible será ≈ 0,7 veces menor. Es lo esperado, y no hay que corregirlo.

## 3. Veredicto
OK MONTAJE f830af8f. Se puede subir sin calibración en marcha, con el sha nuevo en los registros. H12 corre con la regla v3 FINAL y el orden del 032518 (lector → firma subumbral → H12 entera → diana ciega).
