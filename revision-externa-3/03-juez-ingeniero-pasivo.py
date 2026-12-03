# revision-externa-3/03-juez-ingeniero-pasivo.py — juez ingeniero, 3.ª revisión externa (04/12/2026).
# Nota: fijar OMP_NUM_THREADS=1 / OPENBLAS_NUM_THREADS=1 para no ocupar más de un núcleo.
# SOLO CUENTAS LINEALES (árbol pasivo de la 7178, 283 compartimentos; sin canales, sin simular en el tiempo). < 2 s.
# Lee ingenieria/m3_f1_arbol.json (exportado por el equipo). No escribe nada del equipo; imprime y guarda
# revision-externa-3/03-juez-ingeniero-pasivo.json.
# Uso: nice -n 19 timeout 60 ~/jarvis-hud/fly/atlas/venv/bin/python3 -I revision-externa-3/03-juez-ingeniero-pasivo.py ~/jarvis-hud/fly/fusion/ln/equipo
import json, os, sys
import numpy as np

EQ = os.path.abspath(sys.argv[1])
A = json.load(open(os.path.join(EQ, 'ingenieria', 'm3_f1_arbol.json')))
C = np.array(A['C_pF']); gax = np.array(A['gax_nS']); par = np.array(A['padre'])
cl = np.array(A['clase']); d = np.array(A['dist_um']); n = len(C)
TR = [(20, 40), (40, 66), (66, 100), (100, 150)]
mtr = {f'{a}-{b}': np.where((cl == 'siz') & (d >= a) & (d < b))[0] for a, b in TR}


def Yax():
    Y = np.zeros((n, n))
    for i in range(1, n):
        p = par[i]; Y[i, i] += gax[i]; Y[p, p] += gax[i]; Y[i, p] -= gax[i]; Y[p, i] -= gax[i]
    return Y


Y_AX = Yax()


def gleak(rm_cerca, rm_resto, hasta=66.0):
    # Cm 1 µF/cm²  =>  g (nS) = C (pF) / Rm (kΩ·cm² = ms)
    rm = np.where(d <= hasta, rm_cerca, rm_resto)
    return C / rm


def Z(g, f=0.0, extra=None):
    Y = Y_AX + np.diag(g).astype(complex) + 1j * 2 * np.pi * f * 1e-3 * np.diag(C)
    if extra is not None:
        Y = Y + np.diag(extra)
    return np.linalg.inv(Y) * 1000.0  # MΩ


def tau_lenta(g):
    # autovalor más lento del sistema C dV/dt = -Y V  (ms)
    Y = Y_AX + np.diag(g)
    ev = np.linalg.eigvals(np.linalg.solve(np.diag(C), Y)).real
    return float(1.0 / ev.min())


out = {}
mems = {'A (1/50)': gleak(1.0, 50), 'v2 uniforme 26,5': gleak(26.5, 26.5), 'uniforme 10': gleak(10, 10),
        'uniforme 50': gleak(50, 50), 'uniforme 100': gleak(100, 100), 'S libre (0,79/383)': gleak(0.79, 383)}

print('1) R de entrada en el soma, τ lenta y atenuaciones (cociente V_soma/V_tramo para un pulso que nace en el tramo)')
for nom, g in mems.items():
    Z0 = Z(g, 0)
    fila = {'R_MOhm': round(float(Z0[0, 0].real), 1), 'tau_lenta_ms': round(tau_lenta(g), 1)}
    for f in (0, 300):
        Zf = Z(g, f)
        fila[f'tramo_a_soma_{f}Hz'] = {k: round(float(np.mean([abs(Zf[0, j]) / abs(Zf[j, j]) for j in ix])), 3) for k, ix in mtr.items()}
        fila[f'soma_a_tramo_{f}Hz'] = {k: round(float(np.mean([abs(Zf[j, 0]) / abs(Zf[0, 0]) for j in ix])), 3) for k, ix in mtr.items()}
    out[nom] = fila
    print(nom, json.dumps(fila, ensure_ascii=False))

# 2) Escenario «sello flojo / daño en el soma»: membrana sana uniforme; una conductancia hacia 0 mV SOLO en el soma lleva el soma de −65 a −45,3.
#    ¿Dónde queda la zona de disparo? ¿Cuánto sube cada tramo con +50/+100/+125 pA en el soma? (lineal, sin canales: cota)
print('\n2) Sello hacia 0 mV en el soma para dejarlo a −45,3 (membrana uniforme, sin canales)')
esc = {}
for rm in (10, 26.5, 50):
    g = gleak(rm, rm)
    Z0 = Z(g, 0)
    # V = E_L + Zs (gs (0 - V0))  con un solo nodo: dV_soma = R*gs*(0-Vs)  => Vs = -65 + R*gs*(65 - dVs)...

    # resolver gs tal que el soma quede en -45.3: corriente del sello I = gs*(0 - Vs) (pA con nS·mV); dVs = Z00 * I (MΩ·pA = µV) -> /1000 mV
    dVs = 19.7
    I_sello = dVs / (Z0[0, 0].real / 1000.0)  # pA
    gs = I_sello / 45.3  # nS
    # con el sello, nueva matriz
    Zs = Z(g, 0, extra=np.eye(n)[0] * gs)
    Vbase = {k: round(float(-65 + np.mean(Z0[ix, 0].real) / 1000.0 * I_sello), 1) for k, ix in mtr.items()}
    fila = {'R_sin_sello_MOhm': round(float(Z0[0, 0].real), 1), 'g_sello_nS': round(float(gs), 2), 'R_con_sello_MOhm': round(float(Zs[0, 0].real), 1),
            'V_tramos_antes': Vbase}
    for I in (50, 100, 125):
        fila[f'+{I}pA'] = {'soma': round(float(-45.3 + Zs[0, 0].real / 1000.0 * I), 1),
                           **{k: round(float(Vbase[k] + np.mean(Zs[ix, 0].real) / 1000.0 * I), 1) for k, ix in mtr.items()}}
    esc[f'uniforme {rm}'] = fila
    print(f'uniforme {rm}', json.dumps(fila, ensure_ascii=False))
out['sello_en_soma'] = esc

# 3) Lo mismo con la membrana A (la del modelo): el soma y el tronco son tan conductores que la zona cercana sigue al soma.
g = mems['A (1/50)']; Z0 = Z(g, 0)
I_b = 19.7 / (Z0[0, 0].real / 1000.0)
out['A_corriente_mantenimiento'] = {'I_b_pA_pasiva': round(float(I_b), 1),
                                    'V_tramos': {k: round(float(-65 + np.mean(Z0[ix, 0].real) / 1000.0 * I_b), 1) for k, ix in mtr.items()}}
print('\n3) Membrana A, corriente en el soma para −45,3 (pasivo):', json.dumps(out['A_corriente_mantenimiento'], ensure_ascii=False))

# 4) ¿Cuánta conductancia «extra» cerca del soma hace falta para pasar de una R sana a 46 / 67 / 80 MΩ, y qué R queda si esa
#    conductancia se cierra al despolarizar (p. ej. un rectificador entrante)? Base: uniforme 26,5 y 50.
print('\n4) Conductancia extra en soma+tronco (≤ 66 µm), repartida por superficie, para bajar la R')
ext = {}
cerca = d <= 66
for rm in (26.5, 50):
    g0 = gleak(rm, rm)
    res = {}
    for Robj in (46, 67, 80):
        lo, hi = 0.0, 500.0
        for _ in range(60):
            mid = (lo + hi) / 2
            gg = g0 + np.where(cerca, C / C[cerca].sum() * mid, 0)
            if Z(gg, 0)[0, 0].real > Robj: lo = mid
            else: hi = mid
        gg = g0 + np.where(cerca, C / C[cerca].sum() * hi, 0)
        res[f'R{Robj}'] = {'g_extra_nS': round(hi, 2), 'tau_lenta_ms': round(tau_lenta(gg), 1),
                           'aten_300Hz_20-40_a_soma': round(float(np.mean([abs(Z(gg, 300)[0, j]) / abs(Z(gg, 300)[j, j]) for j in mtr['20-40']])), 3)}
    res['R_si_se_cierra'] = round(float(Z(g0, 0)[0, 0].real), 1)
    ext[f'base uniforme {rm}'] = res
    print(f'base uniforme {rm}', json.dumps(res, ensure_ascii=False))
out['conductancia_extra_cerca'] = ext

json.dump(out, open(os.path.join(EQ, 'revision-externa-3', '03-juez-ingeniero-pasivo.json'), 'w'), indent=1, ensure_ascii=False)
