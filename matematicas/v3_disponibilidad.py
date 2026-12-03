#!/usr/bin/env python3
"""matematicas/v3_disponibilidad.py — V3, cuenta barata (sin simular): sodio disponible A = h∞·(0,81·s∞ + 0,19·s∞) en la meseta de la 3C
(≈ −43 mV en la zona, P2-44/biologia-v6 §0.6) y en el reposo (−65), para desplazamientos de la inactivación rápida (dh) y lenta (ds) y pendiente k_h.
Curvas de partida: h∞ O'Dowd −40/6 🟢; s∞ Wang −44,5/5,6 🟢 (las de V6). Referencias: TEH1 (Wang 2013 🟢: h −51,7/5; s −60,2/5); h de Ping −48,3/6,1 🟢.
IDEA: en la meseta sostenida, lo que decide si la zona dispara en tren o queda «excitable y quieta» es, a primer orden, el producto g_Na·A(V_meseta)
(la corriente de sodio que queda); al arrancar desde −65, A ≈ 1 y decide g_Na solo. Por eso g_Na y el desplazamiento NO se separan con la meseta:
solo con el arranque (ráfaga inicial) frente a lo tardío (frenada). Uso: python3 -I matematicas/v3_disponibilidad.py"""
import numpy as np
b = lambda V, vh, k: 1 / (1 + np.exp((V - vh) / k))      # Boltzmann decreciente (inactivación)
def A(V, dh=0.0, kh=6.0, ds=0.0, hv=-40.0, sv=-44.5, ks=5.6): return b(V, hv + dh, kh) * b(V, sv + ds, ks)
print('Disponibilidad del sodio A = h∞·s∞ (s en equilibrio: tras varios s en la meseta)')
print(f"{'variante':38s} {'A(−65)':>7s} {'h(−43)':>7s} {'A(−43) eq.':>10s} {'A(−43)/V6':>9s} {'A(−48)':>7s}")
ref = A(-43)
filas = [('V6 (O\'Dowd −40/6 × Wang −44,5/5,6)', {}), ('h de Ping −48,3/6,1', dict(dh=-8.3, kh=6.1)), ('TEH1 (h −51,7/5; s −60,2/5)', dict(dh=-11.7, kh=5, ds=-15.7, ks=5))]
for dh in (-10, -5, +5, +10, +15): filas.append((f'dh {dh:+d} mV (k 6)', dict(dh=dh)))
for kh in (4, 9.7): filas.append((f'k_h {kh} (V½ −40)', dict(kh=kh)))
for ds in (-10, -5, +5): filas.append((f'ds {ds:+d} mV (lenta)', dict(ds=ds)))
for nom, p in filas:
    h43 = b(-43, -40 + p.get('dh', 0), p.get('kh', 6))
    print(f"{nom:38s} {A(-65, **p):7.3f} {h43:7.3f} {A(-43, **p):10.4f} {A(-43, **p) / ref:9.3f} {A(-48, **p):7.4f}")
print('\nEquivalencia a primer orden en la meseta: g_Na·A(−43) constante. g_Na que da el MISMO sodio sostenido que V6 (g_Na 60, sin desplazar):')
for nom, p in filas: print(f"  {nom:38s} g_Na equivalente = {60 * ref / A(-43, **p):8.1f} nS/pF   (y en el arranque, desde −65, la V6 con ese g_Na tendría {A(-65, **p) * 60 * ref / A(-43, **p):.1f} frente a {A(-65) * 60:.1f})")
