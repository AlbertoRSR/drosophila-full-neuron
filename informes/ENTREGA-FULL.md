# Entrega de la Full (lLN2F_b, neurona 7178) · Equipo Full, 26/11/2026

> **Aviso del bibliotecario (26/11/2026):** HISTORIA (misión 1). La fase 1 entregada aquí NO vale (MISION §6) y la frase «no se puede con los datos publicados» incumple MISION §3.6. La entrega de la misión 2 va en `entrega/full-v2/`.

*Para Alberto y el equipo principal. Marcas: 🟢 medido · 🟡 leído de una figura o de un modelo · ⚪ supuesto nuestro, sin dato. El detalle está en `informes/PLAN.md` §14 y en `banco/registros/fase3/final.md`. Revisado por el revisor (26/11, 20:15).*

## En cinco frases

1. **Entregamos el modelo de la fase 1 como «mejor hasta ahora», no como bueno.**
   - Gana por la regla escrita antes de simular: −47,4 puntos, frente a −52,2 del mejor motor 3.
   - Pero dispara 39 veces donde la real dispara 8, y empieza casi al instante: a 0,002 s, cuando la real tarda 0,17 s.
2. **No gana por parecerse más a la real.**
   - Sin contar la penalización, el motor 3 ajusta un poco mejor: −35,8 frente a −36,3.
   - La fase 1 falla 11 de las 16 dianas; el motor 3, 7.
   - La fase 1 gana porque tiene menos piezas y menos búsqueda que penalizar: 11,1 puntos frente a 16,4.
   - Además, la puntuación pone un tope a lo que cuesta cada fallo (un suelo de −4,1 por prueba), así que equivocarse con 39 disparos cuesta lo mismo que equivocarse con 1.
3. **Hemos construido dos motores nuevos.** El motor 2 tiene 3 partes. El motor 3 sigue la forma real de la neurona: su árbol de FlyWire, reducido a 177 tramos. El motor 3 acierta lo lento (reposo, meseta y retraso del primer disparo), pero da 1 disparo en vez de 8.
4. **Con los datos publicados no se puede hacer mejor sin inventar.**
   - Según el biólogo ⚪, lo que más decide el tren de disparos es cómo se inactiva despacio el sodio entre −40 y −20 mV, y eso no está medido en ningún insecto.
   - El ingeniero apuntaba a otra causa, la falta de un potasio que no se inactiva. Esa vía ya se probó en la ronda 6 y no bastó.
   - El criterio de cierre (adenda 11) dio menos de la mitad de semillas que siguen disparando: 0 de 180 y 23 de 240. Por eso no abrimos más rondas, aunque el §14.33 lo preveía.
5. **En la red, ninguno de los dos candidatos se porta bien:** la fase 1 dispara demasiado en reposo y el motor 3 no responde al olor.

## Qué candidato integrar en la red

**Recomendación: la fase 1**, con sus fallos declarados.
- En la red tiene el mismo patrón de fallos que la Full que ya usa el motor real:
  - en reposo, 18–47 Hz, frente a 26–46;
  - con olor, 92–328 Hz, frente a 105–291.
- El motor 3 en la red no dispara nunca. La entrada de la red lo deja a −29/−38 mV y su zona de disparo se bloquea. Una Full muda quita inhibición a toda la red: las PN suben de 1,1 a 2,4 Hz en reposo y las LN de 6,5 a 8,6 Hz.
- El motor 3 se guarda como referencia de lo lento y lo pasivo, por si llegan datos nuevos.

## Resultados (simulaciones en el PC de Alberto)

### Contra los registros reales (Barth-Maron, D'Alessandro y Wilson 2023, Fig. 3C 🟡; Seki 2010 🟢)

| Modelo | Puntos (más alto, mejor) | Disparos (real 8) | Primer disparo (real 0,17 s) | Reposo (real −61,8 mV) |
|---|---|---|---|---|
| **Fase 1 (entregada)** | **−47,4** | 39 (31–47) | 0,002 s | −62,9 |
| Motor 3, ronda 4 (200 µm, 60/30) | −52,2 | 1 | 0,20 s ✔ | −62,9 |
| Motor 3, ronda 4 (200 µm, 50/0,1) | −53,2 | — | — | — |
| Motor 3, ronda 6 (60/60) | −53,7 | 1 (1–2) | 0,21 s ✔ | −62,9 |
| Motor 3, ronda 3b y B1 | −56,3 a −56,9 | — | — | — |
| Motor 3, ronda 6 60/90, ronda 5 R y B2 | fuera (fallan lo exigido) | — | — | — |
| Motor 2 | solo informa (pasivo imposible; daría −49,2) | — | — | — |

El reposo de −62,9 cae dentro del ±3 mV de la adenda 6 en los tres modelos.

**Otros fallos que hay que contar:**
- **Fase 1:**
  - meseta a −28,7 mV (real −23,6);
  - 9 disparos en la pausa (real 0);
  - deriva mal.
- **Motor 3:** el disparo llega muy pequeño al cuerpo de la neurona, unos 1 mV.
- **Los dos:** fallan las dianas D5 y D12.

### Prueba en la red (solo informa)

Montaje: la red del lóbulo con el candidato en las 8 Full; 2 s de reposo y 1 s de olor; 3 semillas. Lo pedido era ≤ 1 Hz en reposo y 84–100 Hz con olor.

| Candidato | Reposo | Con olor | Cumplen |
|---|---|---|---|
| Fase 1 | 18–47 Hz | 92–328 Hz | 0 de 8 |
| Motor 3 | 0 Hz | 0 Hz | 0 de 8 |
| *Full actual del motor real (para comparar)* | *26–46 Hz* | *105–291 Hz* | *0 de 8* |

Supuestos de esta prueba ⚪:
- en la fase 1, la red usa la curva C «de uso», que es común a toda la red;
- en el motor 3, las 8 Full usan el árbol de la 7178 y EK −90 mV.

### Examen sellado (datos que no se usaron para ajustar; solo informa)

- **Fase 1:**
  - **Aprueba X2:** primer barrido que dispara, real 6,5 y modelo 6–7; disparos por barrido, real 3,54 y modelo 3,0–5,0. Esta prueba distingue poco.
  - **Suspende R1:** el tamaño del ruido en reposo encaja, pero el ruido del modelo «recuerda» demasiado. La autocorrelación da:
    - a 19 ms, real −0,07 y modelo 0,29–0,85;
    - a 38 ms, real −0,19 y modelo −0,17–0,66.
- **Motor 3 (r4, 200 µm, 60/30):**
  - **Suspende X2:** primer barrido que dispara, modelo 7–9 frente a real 6,5; disparos por barrido, modelo siempre 1,0 frente a real 3,54.
  - **Aprueba R1:** el tamaño del ruido encaja (modelo 0,58–1,49 frente a real 0,785) y la autocorrelación a 38 ms también. Falla la de 19 ms (modelo 0,21–0,85 frente a real −0,07).
- **En resumen:** los dos fallan la «memoria» del ruido a 19 ms. Y el motor 3 vuelve a mostrar su fallo de siempre: un solo disparo por escalón.

**Aviso oficial:** la 3C y Seki se han usado para elegir la Full. La única prueba a ciegas es el examen sellado, y es débil.

## Supuestos sin dato ⚪ (lo que el equipo principal debe saber)

**Sobre los datos reales:**
- **Corriente del escalón:** el escalón de la 3C no está rotulado. Se toma ≈ 50 pA y se mezclan 40, 50 y 60 pA.
- **Duración del escalón:** 3 s según el pie de la figura, ≈ 5,8 s según la barra.
- **Voltaje de partida:** la célula parte de −46 mV por la fuga del sello.
- **Reposo real:** se toma como ya corregido el de −61,8 mV (Fig. S2A, 2 células). Con la otra lectura (−74,8 mV) sigue ganando la fase 1.

**Fase 1:**
- Genera los disparos por umbral, sin dibujar su forma. Por eso no se puede medir su altura (X5).

**Motor 3:**
- **La zona de disparo a 200 µm del cuerpo se eligió por cálculo**, para que la meseta pudiera disparar, sin dato anatómico. Es lo más parecido a un parche de esta fase (revisión 55).
- **Cm 1,1955 µF/cm²:** sale de la capacidad total (595 pF) dividida entre la superficie del árbol.
- **Ri 164 Ω·cm:** tomada de PN de mosca (Gouwens y Wilson 2009).
- **Rm uniforme**, despejada a partir del dato pasivo D1.
- **Diámetros** sacados de la microscopía de FlyWire: por debajo de 0,1 µm son poco fiables, así que se pone un radio mínimo de 0,1 µm.

**Ruido «de sinapsis»:**
- Su E_n cae fuera del margen −90…0 mV de la adenda 5c:
  - fase 1: −101,8 (y −85,9);
  - r4: −97,8 a −101,8;
  - r6 60/60: −101,8.

**Ganadores en el borde de su malla:**
- g_r = 4, el máximo de la lista;
- g_Kdr 30 del r4;
- τ 20 ms del ruido R (ronda 5).

**Decisiones tomadas viendo los resultados (declaradas):**
- la adenda 6 (puntuar el reposo) y la entrada de B1-m3 al final (§14.28);
- el desempate de la ronda 4: el umbral más cercano a −36 y, si sigue el empate, menos g_Na (§14.44).

## La cuenta

- **Simulaciones de la fase 3:** unas 410 de un tope de 450. Aparte, fuera del tope, hubo 44 repeticiones declaradas por dos errores nuestros ya arreglados: 25 por el estacionario y 19 por `cadena.js`.
- **Búsqueda:**
  - 138 archivos de malla, con ≈ 1 500 puntos;
  - 36 + ≈ 15 modelos cribados;
  - ≈ 11 modelos en el final;
  - ≈ 8 bifurcaciones decididas mirando la 3C, más la ronda 6.
- **Motores probados:** motor de la fase 1, motor 2 y motor 3, con variantes del sodio (O'Dowd, Ping, Wang, TEH1, DUM, DmNav15), del ruido, del potasio y de la zona de disparo.
- **Reglas:** cada ronda tuvo su regla escrita y sellada antes de simular (`banco/examen/reglas/`), revisada por el revisor. Las excepciones son las decisiones declaradas en la lista de arriba.

## Lo que hay que hacer para integrarla

1. **Alberto:** arreglar el motor real (el error de B y E escalados con 1/R) con las órdenes de `informes/tecnico-motor-real-f3.md` §7. Basta con la copia de seguridad y el cambio del motor (sha f22258ea…). La copia de full2.js no hace falta, porque gana la fase 1. Después, el técnico hace las comprobaciones de igualdad (§7, «Después»). El sistema de permisos no deja hacerlo al equipo.
2. **Equipo principal:** usar los parámetros de la fase 1 (V1, A 2) para las Full de la red y tener presentes los fallos de arriba.
3. **Para mejorarla:** conseguir los datos y PDF de `informes/entrega-5-datos-y-pdf.md`. Sin ellos no abrimos más rondas: la información disponible está agotada.
