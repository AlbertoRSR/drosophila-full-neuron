# Regla: firma subumbral de la adaptación lenta (deriva tras la ráfaga). Ingeniero, escrita ANTES de correr nada. PROPUESTA: pendiente del visto del revisor y de la decisión del director.

Base: informes/ingenieria-diagnostico.md §2–4. Nada de esto se ha corrido en el modelo.

## Declaración de NO ceguera
- La deriva de Seki ya está medida y la he visto (lector, figuras/deriva_extra.json):
  - +30 pA (2D1): −0,78 mV/s, ventana 0,454–2,9 s;
  - +50 pA (2D2): −1,17 mV/s, ventana 0,616–2,9 s;
  - 3C: −0,05 ± 0,15 mV/s (mitad).
- Los trazos 2D1/2D2 son de la célula #1 de Seki, ya GASTADA como patrón (PLAN §12.6). Su deriva no se ha usado nunca para elegir ni calibrar (solo se quitó para medir la sd del ruido).
- Las previsiones de abajo salen de la física, sin números libres, pero NO son ciegas.

## Previsiones de signo de la pendiente subumbral tras la ráfaga (Seki +30/+50) y cociente +50/+30
| Hipótesis | Signo | Cociente +50/+30 | Rin al final del pulso | 3C (pendiente 0,3–5,5 s) |
|---|---|---|---|---|
| H12a / H-D bomba (corriente por disparo, τ 7–20 s) | POSITIVO (se recupera tras la ráfaga) | ≈ cociente de disparos (≈ 5) | igual | ≈ 0 o ligeramente negativa mientras dispara |
| H12b — C con suelo p (pieza del motor: SOLO sube el umbral, sin corriente) | 0 (la pieza no toca el voltaje) | indefinido (0/0) | igual | 0 |
| H12b leída como inactivación lenta de una corriente persistente de sodio (H-Cp; NO es lo que programa el técnico) | NEGATIVO | por voltaje, ≈ 1,5–3 | SUBE | negativa |
| H-Kv potasio lento por voltaje (pieza B) | NEGATIVO | ≈ 1,5–3 | BAJA | negativa |
| H-Ks potasio lento por disparos (sAHP/KNa; no está en el motor) | negativo mientras sube, positivo al decaer | ≈ 5 | baja | pequeña |
Consecuencia escrita antes: H12b tal como se programa NO puede explicar la deriva negativa de Seki (ni dañarla). Si H12b se adopta, la deriva de Seki necesitaría otra pieza (o ser artefacto), y la 3C plana la favorece. Si se modela el suelo como sodio persistente real (corriente), la previsión pasa a la fila H-Cp.

## Regla de compatibilidad (si el director decide correrla)
Una hipótesis es COMPATIBLE si algún valor de su margen FÍSICO da a la vez:
- (i) el signo de las dos pendientes de Seki;
- (ii) su tamaño dentro de un factor 2 (una célula);
- (iii) en la 3C, |pendiente| ≤ 0,35 mV/s.
Ventanas y método: los del lector (pluma de la 3C emulada). Protocolo de Seki a igual voltaje (regla v2 del patrón), sin ruido; Rin con −5 pA durante 100 ms a 2,6 s.
Resultados:
- ninguna compatible → se informa «Seki y 3C discrepan en la deriva» (falla NP2426 ≈ Full o la deriva de Seki es un artefacto) y decide el director;
- una compatible → su ganancia se podría calibrar con UN número (pendiente +50, declarada CAL), con +30 y la 3C de comprobación;
- varias → se separan por el cambio de la Rin.
No usa: D7–D16, la tardía de Seki, el patrón de Seki, D13 ni R1.
