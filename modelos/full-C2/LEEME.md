# full-C2 — familia C, variante C2 (M3B-15): full-C + un potasio sostenido en el árbol

**Hipótesis.** Es la de full-C: la Full dispara en el árbol, el soma es un satélite pasivo y el umbral sale de la disponibilidad del sodio Para. A eso se añade **un potasio sostenido, no inactivante, tipo Shab**, también en el árbol. Ese potasio da pendiente positiva cerca del reposo, cierra el pliegue que deja la corriente de ventana del sodio, y así la célula puede reposar estable a −45,3 mV sin sostén, como la de la 3C.

## Ecuaciones (las de full-C más el término de potasio)
```
Árbol: C_d·dV_d/dt = −(C_d/τ_m)(V_d−E_L) − g_c(V_d−V_s) + ḡ_Na·m∞·[(1−p)·h·s + p]·(E_Na−V_d) − gK·n·(V_d−E_K) + I_sin + ruido
       dn/dt = (n∞(V_d) − n)/τ_n;  n∞ = 1/(1+e^(−(V−V½K)/k_K))
```

| Término nuevo | Qué es en la célula | Dato |
|---|---|---|
| gK | cantidad de potasio sostenido en el árbol | ajustado: 90 nS (≈ 1,5 mS/cm²); 8.º número libre |
| n∞, V½K = −10 mV | activación del potasio sostenido (Shab) | Peng y Wu 2007, Tabla 2, T4 silvestre: −10 ± 2 (neuronas de embrión en cultivo, ⚪ de origen 🟢) |
| k_K = 12 mV | pendiente de esa activación | ⚪, margen 8–16 (sin dato) |
| τ_n = 5 ms | rapidez de activación | ⚪, sensibilidad 2,5–10 |
| E_K = −97,6 mV | inversión del potasio | soluciones de Barth-Maron (140 mM dentro, 3 mM fuera) |
| sin inactivación | el T4 decae con τ2 > 400 ms (biólogo) | **si se inactivara a −45 mV, el arreglo se pierde** (sensibilidad) |

El resto de los términos, el arranque estacionario y la integración son como en `modelos/full-C/LEEME.md`. Firma: `informes/3b/firma-biologo-C-f2.md` §C2.
