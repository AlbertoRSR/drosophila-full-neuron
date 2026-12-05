# full-C — familia C: «árbol de sodio con soma satélite» (modelador C, Fase 2, 04/12/2026)

**Hipótesis que encarna.** La Full dispara en su árbol, que llena el lóbulo y se comporta casi como un solo punto eléctrico. El soma, donde va el electrodo, es un satélite pasivo colgado de una neurita. El umbral no es un número del modelo: sale de cuánto sodio Para queda libre de inactivación (rápida y lenta), con las curvas medidas del canal. Plan: `informes/3b/plan-C.md` (v2). Construcción y resultados: `informes/3b/familia-C.md`.

## Ecuaciones
```
Soma:  C_s·dV_s/dt = −(C_s/τ_m)(V_s−E_L) − g_c(V_s−V_d) + I_el + gSello(ESello−V_s)
Árbol: C_d·dV_d/dt = −(C_d/τ_m)(V_d−E_L) − g_c(V_d−V_s) + ḡ_Na·m∞(V_d)·[(1−p)·h·s + p]·(E_Na−V_d) + I_sin + ruido
       dh/dt = (h∞−h)/τ_h(V_d);  s = w_a·s_a + w_b·s_b;  ds_x/dt = (s∞−s_x)/τ_x(V_d)
Disparo: dV_d/dt ≥ 20 mV/ms (o V_d ≥ 0 mV) → cuenta 1; plantilla de 1 ms a +20 mV en el árbol (el soma la ve por g_c);
         h y s evolucionan con su cinética durante la plantilla; después V_d = V_r.
```

## Cada término, con su sentido físico

| Término | Qué es en la célula | Dato |
|---|---|---|
| C_s | soma (radio 6,16 µm) | FlyWire 🟢 × Cm 1 µF/cm² ⚪ |
| C_d | todo el árbol (59 000 µm²) | FlyWire 🟢 × Cm ⚪ |
| C/τ_m | fuga pasiva de la membrana, la misma en soma y árbol | τ_m = 20 ms, ajustado (J2) |
| g_c | la neurita que une soma y árbol (66 µm, radio ≈ 0,74 µm) | geometría + Ri = 100 Ω·cm ⚪ → 32 nS |
| E_L | reposo de la fuga | calibrado: reposo sin sostén a −45,3 mV (J2-V0) |
| gSello, ESello, I_el | el electrodo y su sello, **en el soma** | registro (calibrar_registro.js) |
| m∞ | activación de Para, instantánea | Wang 2013 Tabla 1 (media de 3 variantes) + ΔV_Na |
| h, τ_h | inactivación rápida de Para | Wang Tabla 1 y Fig. 5B/5D; O'Dowd 1988; τ_h interpolado en la tabla medida |
| s_a, s_b | inactivación lenta (segundos): la memoria de la célula | Wang Tablas 1, 2 y S1 |
| ΔV_Na | desplazamiento común de las curvas de Para (variante, subunidad, preparación) | ajustado: +2,5 mV, dentro del rango de Wang |
| ḡ_Na | cantidad de sodio en el árbol | ajustado: 500 nS (0,85 nS/pF) |
| p | sodio que no se inactiva | ajustado a 0 (J2-V0; O'Dowd 1988) |
| plantilla, V_r | el pico del disparo y la repolarización por potasio (Kdr, sin modelo explícito) | ⚪, sin efecto en el ajuste dentro de su margen |
| I_sin, ruido | entradas de la red y ruido del banco, **en el árbol** | anatomía (Barth-Maron 2023) |
| I_gap | unión eléctrica | **peso 0**: sin dato en la Full (biólogo) |

## Arranque
En su primer paso, y tras `reposo()`, la célula se coloca en su **estado estacionario** con las entradas constantes de ese paso: la raíz estable más baja de la corriente total, con h = h∞ y s = s∞. Así arranca sin transitorio (M3B-11).

## Números libres
Son 7: τ_m, ḡ_Na, ΔV_Na, p, E_L, g_c y la elección «sodio solo en el árbol». El detalle está en `parametros.json`. El registro va aparte (M3B-05). Ninguna pieza depende de J4.
