## 11. Adenda 4c: mini-malla g_Na × g_Kdr del motor 3, solo con Seki (23/11, antes de correr)

**Motivo** (PLAN §14.20): la zona de disparo del motor 3 es 4,9 veces mayor que la del motor 2, así que las densidades del motor 2 no valen. Lo que el ingeniero ya ha probado:

| g_Na | Resultado |
|---|---|
| 55 / 70 / 120 | imposibles |
| 45 | Seki −27/−28 mV y 4,1 ms; sin disparos en la 3C |
| 37 | sin anchura medible |
| 30 | no dispara en Seki |

La adenda 4 ya preveía «g_Na y g_Kdr rehechos con Seki»: esto lo concreta. **Sin gdl nuevos:** g_Na y g_Kdr ya están contados en la base del motor 3 (adenda 4, §9.2).

- **Combinaciones:** las de B1 y B2 de la etapa 0 v2, con s TEH1:
  - Ping, k_a 3,5, τ 3580;
  - Ping, k_a 5, τ 1500.
- **Malla:**
  - g_Na ∈ {38, 40, 42, 44, 46, 48, 50, 52, 54} nS/pF: fina entre el último sin anchura (37) y el primero imposible (55);
  - g_Kdr ∈ {0,1; 3; 10; 30}.
  - Por combinación son 36 puntos; el corte de `malla.js` tras 2 imposibles seguidos se mantiene.
- **Cómo:** `turno.sh motor3/banco3.js SCRIPT=banco/f2/malla.js H=Ping KA=… P=0 TAU=… SS=TEH1 GNA=38,40,…,54 GK=0.1,3,10,30`.
- **Cuenta de corridas:** 2, una por combinación (cada una recorre su malla en serie).
  - Si el banco las parte para ir más rápido, como mucho 8 a la vez (memoria), y con nombres de salida distintos para no pisar el archivo.
  - Partirla no cambia los puntos.
  - Sustituyen a las 2 mallas de M0 del cribado del motor 3 (adenda 4): **0 corridas nuevas sobre el tope de 252.**
- **Elección mecánica,** con la misma LL de la etapa 0: umbral −36,0 con DE 7,9 y anchura 2,12 con DE 0,40, cada término con el suelo max(LL, −4,1) de la adenda 3. El mejor punto de cada combinación es la base del motor 3 (B1-m3 y B2-m3).
  - Punto sin ningún disparo en Seki: excluido.
  - Punto con disparo pero sin anchura medible: el término de anchura vale −4,1 (el suelo).
- **Una sola ampliación,** solo si el mejor cae en g_Na 54 y 56 no es imposible: {56; 58}. Y solo si cae en g_Na 38: {36; 34}.
- **Aviso escrito antes** (ingeniero): el motor 3 puede no dar la anchura de Seki (a g_Na 45 sale 4,1 ms). Si el mejor punto falla la anchura, se dice. **No se arregla con números sin dato:** el motor 3 compite con lo que salga, y la puntuación global lo castigará donde falle.
