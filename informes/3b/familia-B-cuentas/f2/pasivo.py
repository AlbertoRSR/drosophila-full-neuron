#!/usr/bin/env python3
"""Fase 2, familia B — P3 (ajuste pasivo), D1 (B1 frente a B2 en lo pasivo) y D2 (B2-d frente a B2-s con J3-S). Modelador B, 04/12/2026.
SIN simular (0 corridas×semilla): respuestas analíticas de 1 y 2 compartimentos a un escalón de corriente en el soma.
Solo datos de AJUSTE: datos/3b/ajuste/salman_ajuste.json (J1 por célula: τ1, τ2, w, fracción de la 1.ª muestra; «tipo no verificado», M3B-13),
datos/3b/ajuste/bm3C_pasivo.json (J2), datos/3b/ajuste/geometria_full.json (ρ = Cs/Cd), banco/m3b/examen/reales_ajuste.json (J1-tau, J3-S).
σ: en Salman, la DE entre las 16 células (en ln para τ); en la 3C (n = 1), la misma DE entre células de Salman (MISION §2.1) + su error propio.
Uso: nice -n 10 ~/jarvis-hud/fly/atlas/venv/bin/python informes/3b/familia-B-cuentas/f2/pasivo.py → informes/3b/familia-B-cuentas/f2/salida/pasivo.json"""
import json, os, hashlib, platform, datetime
import numpy as np
from scipy.optimize import minimize
AQUI = os.path.dirname(os.path.abspath(__file__)); EQ = os.path.abspath(os.path.join(AQUI, '..', '..', '..', '..'))
F = {'S': 'datos/3b/ajuste/salman_ajuste.json', 'B': 'datos/3b/ajuste/bm3C_pasivo.json', 'G': 'datos/3b/ajuste/geometria_full.json', 'R': 'banco/m3b/examen/reales_ajuste.json'}
D = {k: json.load(open(os.path.join(EQ, v))) for k, v in F.items()}
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest()[:16]
out = {'guion': 'informes/3b/familia-B-cuentas/f2/pasivo.py', 'sha_guion': sha(__file__), 'entradas': {v: sha(os.path.join(EQ, v)) for v in F.values()},
       'maquina': platform.node(), 'fecha': datetime.datetime.now().isoformat(timespec='seconds'), 'corridas_x_semilla': 0}
cel = D['S']['J1_J3_por_celula']
arr = lambda k: np.array([c[k] for c in cel.values()], float)
t1, t2, w, f0 = arr('tau1_carga_ms'), arr('tau2_carga_ms'), np.clip(arr('peso_tau1_carga'), 0, 1), arr('salto_instantaneo_fraccion')
obsS = {'ln_tau1': (np.median(np.log(t1)), np.std(np.log(t1), ddof=1)), 'ln_tau2': (np.median(np.log(t2)), np.std(np.log(t2), ddof=1)),
        'w': (np.median(w), np.std(w, ddof=1)), 'f0_1a_muestra': (np.median(f0), np.std(f0, ddof=1))}
B = D['B']; fl = B['flanco_inicio']; rs = B['resumen_sin_disparos']['mascara_60ms']
w3 = (fl['V_tras_vertical_0.03_0.06s_mV'] - fl['V_antes_-0.2_-0.02s_mV']) / (rs['V_meseta_primera_mitad_mV'] - fl['V_antes_-0.2_-0.02s_mV'])
tau3, tau3_ee = 58.7, 12.3     # informes/3b/familia-B-cuentas/f0/salida/cuentas_f0.json (v2)
obs3 = {'w_3C': (w3, obsS['w'][1]), 'ln_tau_lenta_3C': (np.log(tau3), np.hypot(tau3_ee / tau3, obsS['ln_tau2'][1]))}
RA = D['R']['rasgos']; J1tau = RA['J1-tau']
G = D['G']['celulas']; rho_geo = np.mean([g['area_soma_um2'] / g['area_arbol_um2'] for g in G.values()])
out['observables'] = {'salman': {k: [float(a), float(b)] for k, (a, b) in obsS.items()}, '3C': {k: [float(a), float(b)] for k, (a, b) in obs3.items()},
                      'J1-tau_examen': [J1tau['real'], J1tau['sigma_entre_log']], 'rho_geo_area': float(rho_geo)}

def dos_comp(tm, gam, rho, q=0.0):
    """Respuesta normalizada del soma a un escalón en el soma; membrana uniforme (G/C = 1/tm); Cd = 1, Cs = rho, Gd = 1/tm, Gc = gam·Gd.
       q = fracción instantánea del electrodo (R_e / R_total). Devuelve τ1, τ2, w (peso del modo rápido en la parte de membrana), f0 y la curva."""
    Cs, Cd, Gd = rho, 1.0, 1.0 / tm; Gs = Cs / tm; Gc = gam * Gd
    A = np.array([[-(Gs + Gc) / Cs, Gc / Cs], [Gc / Cd, -(Gd + Gc) / Cd]]); b = np.array([1 / Cs, 0.0])
    lam, V = np.linalg.eig(A); vinf = -np.linalg.solve(A, b)
    c = np.linalg.solve(V, -vinf)    # x(t) = vinf + V·diag(e^{λt})·c
    amp = -(V[0, :] * c)            # aportación de cada modo a la carga del soma (positiva)
    o = np.argsort(-lam.real)        # lento primero
    tau_l, tau_r = -1 / lam[o[0]].real, -1 / lam[o[1]].real
    a_l, a_r = amp[o[0]].real, amp[o[1]].real; tot = a_l + a_r
    wr = a_r / tot
    t = np.arange(0, 500.001, 0.2)
    curva = q + (1 - q) * (1 - (a_l * np.exp(-t / tau_l) + a_r * np.exp(-t / tau_r)) / tot)
    return dict(tau1=tau_r, tau2=tau_l, w=q + (1 - q) * wr, f0=float(curva[1]), curva=curva, t=t, transf_soma_arbol=float(vinf[1] / vinf[0]))
def un_comp(tm, q=0.0):
    t = np.arange(0, 500.001, 0.2); curva = q + (1 - q) * (1 - np.exp(-t / tm))
    return dict(tau1=0.1, tau2=tm, w=q, f0=float(curva[1]), curva=curva, t=t)    # τ1: lo instantáneo, por debajo de la muestra (0,2 ms)
def tau_1exp(r):   # como medidas.medirAjusteSalman: 1 exponencial a la carga normalizada 0–500 ms a 5 kHz, rejilla en ln
    m = r['curva']; tt = r['t']; best, tau = np.inf, np.nan
    for lt in np.arange(np.log(0.2), np.log(500), 0.01):
        sse = np.sum((m - (1 - np.exp(-tt / np.exp(lt)))) ** 2)
        if sse < best: best, tau = sse, np.exp(lt)
    return tau
def zs(rS, r3, con_extra=True):
    z = {'J1-tau(examen)': (np.log(tau_1exp(rS)) - np.log(J1tau['real'])) / np.hypot(J1tau['sigma_lectura_log'], J1tau['sigma_entre_log'])}
    if con_extra:
        z.update({'ln_tau1': (np.log(rS['tau1']) - obsS['ln_tau1'][0]) / obsS['ln_tau1'][1], 'ln_tau2': (np.log(rS['tau2']) - obsS['ln_tau2'][0]) / obsS['ln_tau2'][1],
                  'w': (rS['w'] - obsS['w'][0]) / obsS['w'][1], 'f0': (rS['f0'] - obsS['f0_1a_muestra'][0]) / obsS['f0_1a_muestra'][1],
                  'w_3C': (r3['w'] - obs3['w_3C'][0]) / obs3['w_3C'][1], 'ln_tau_lenta_3C': (np.log(r3['tau2']) - obs3['ln_tau_lenta_3C'][0]) / obs3['ln_tau_lenta_3C'][1]})
    return {k: float(v) for k, v in z.items()}
S2 = lambda z: sum(v * v for v in z.values())

res = {}
for extra in (True, False):
    etq = 'con_J1_extra' if extra else 'solo_rasgos_del_examen'
    # B2: libres τm, γ (ρ fijo por la geometría); R_e = 0 (la regla del examen toma la R_e mínima)
    f2 = lambda x: S2(zs(dos_comp(np.exp(x[0]), np.exp(x[1]), rho_geo), dos_comp(np.exp(x[0]), np.exp(x[1]), rho_geo), extra))
    bestB2 = min((minimize(f2, x0, method='Nelder-Mead', options={'xatol': 1e-4, 'fatol': 1e-6}) for x0 in ([np.log(60), np.log(0.2)], [np.log(30), np.log(1)], [np.log(100), np.log(0.05)])), key=lambda r: r.fun)
    tm2, g2 = np.exp(bestB2.x); r2 = dos_comp(tm2, g2, rho_geo)
    # B1: libre τm; R_e (fracción q) en Salman como el registro del examen (q ∈ [0, 0,6]); en la 3C, q = 0 (el puente de BM, sin dato de R_e)
    def f1(x):
        tm, q = np.exp(x[0]), 0.6 / (1 + np.exp(-x[1]))
        return S2(zs(un_comp(tm, q), un_comp(tm, 0.0), extra))
    bestB1 = min((minimize(f1, x0, method='Nelder-Mead') for x0 in ([np.log(60), -2.0], [np.log(10), 0.0], [np.log(60), 2.0])), key=lambda r: r.fun)
    tm1, q1 = np.exp(bestB1.x[0]), 0.6 / (1 + np.exp(-bestB1.x[1])); r1 = un_comp(tm1, q1)
    res[etq] = {'B2': dict(tau_m_ms=float(tm2), gamma=float(g2), rho_fijo=float(rho_geo), tau1_ms=float(r2['tau1']), tau2_ms=float(r2['tau2']), w=float(r2['w']), f0=r2['f0'],
                           transf_soma_arbol=r2['transf_soma_arbol'], z=zs(r2, r2, extra), Sz2=float(bestB2.fun), k=2),
                'B1': dict(tau_m_ms=float(tm1), q_Re=float(q1), z=zs(r1, un_comp(tm1, 0.0), extra), Sz2=float(bestB1.fun), k=1, k_registro_extra=1),
                'D1_dSz2_B1_menos_B2': float(bestB1.fun - bestB2.fun)}
# Perfiles de B2 (con J1 extra): τm y γ, reajustando el otro
perf = {}
for nom, rej in (('tau_m_ms', np.exp(np.linspace(np.log(20), np.log(200), 25))), ('gamma', np.exp(np.linspace(np.log(0.03), np.log(1.5), 25)))):
    fila = []
    for v in rej:
        if nom == 'tau_m_ms': f = lambda x: S2(zs(dos_comp(v, np.exp(x[0]), rho_geo), dos_comp(v, np.exp(x[0]), rho_geo)))
        else: f = lambda x: S2(zs(dos_comp(np.exp(x[0]), v, rho_geo), dos_comp(np.exp(x[0]), v, rho_geo)))
        r = minimize(f, [np.log(0.2 if nom == 'tau_m_ms' else 60)], method='Nelder-Mead'); fila.append([float(v), float(r.fun)])
    perf[nom] = fila
out['P3_D1'] = res; out['perfiles_B2'] = perf
# Sensibilidad de B2 a ρ (radio mediano en vez del área: ×2) y a Cm (no entra: todo es relativo)
rho2 = np.mean([g['area_soma_um2'] / g['area_arbol_radio_mediano_um2'] for g in G.values()])
f = lambda x: S2(zs(dos_comp(np.exp(x[0]), np.exp(x[1]), rho2), dos_comp(np.exp(x[0]), np.exp(x[1]), rho2)))
r = minimize(f, bestB2.x, method='Nelder-Mead'); out['sens_rho_radio_mediano'] = dict(rho=float(rho2), tau_m_ms=float(np.exp(r.x[0])), gamma=float(np.exp(r.x[1])), Sz2=float(r.fun))

# D2: J3-S por célula (4 células con disparos grandes; reales_ajuste) frente a la transferencia soma→árbol de cada célula.
#   B2-d: distancia en el soma = d_arbol / t_celula;  B2-s: distancia en el soma = d (constante). Un libre cada una (d). σ = 1 mV (lectura) ⊕ 2 mV
#   (V previo tomado como la mediana de la célula, ⚪). t_celula sale de SU w, τ1, τ2 con membrana uniforme (cuentas_f0).
nombres = {'A-N5': 'ABAF-N5', 'A-N7': 'ABAF-N7', 'A-N8': 'ABAF-N8', 'S-N2': '5HT-N2'}
def t_cel(c):
    a, b, ww = c['tau1_carga_ms'], c['tau2_carga_ms'], min(c['peso_tau1_carga'], 0.999); rho = (a / b) * (1 - ww) / ww; g = (b / a - 1) * rho / (1 + rho); return g / (1 + g)
dist, tt = [], []
for k, th in RA['J3-S']['por_celula'].items():
    c = cel[nombres[k]]; dist.append(th - c['Vpre_mV_mediana']); tt.append(t_cel(c))
dist, tt = np.array(dist), np.array(tt); sig = np.hypot(1.0, 2.0)
dd = np.sum(dist / tt) / np.sum(1 / tt ** 2)             # mínimos cuadrados de dist ≈ dd·(1/t)
Sd = float(np.sum(((dist - dd / tt) / sig) ** 2)); Ss = float(np.sum(((dist - dist.mean()) / sig) ** 2))
# intermedio: dist = a + b/t (2 libres)
X = np.vstack([np.ones_like(tt), 1 / tt]).T; coef, *_ = np.linalg.lstsq(X, dist, rcond=None); Si = float(np.sum(((dist - X @ coef) / sig) ** 2))
out['D2'] = dict(celulas=list(RA['J3-S']['por_celula'].keys()), distancia_soma_mV=dist.tolist(), transf_soma_arbol=tt.tolist(), sigma_mV=float(sig),
                 B2d=dict(d_arbol_mV=float(dd), Sz2=Sd, k=1), B2s=dict(d_soma_mV=float(dist.mean()), Sz2=Ss, k=1), intermedio=dict(a_mV=float(coef[0]), b_mV=float(coef[1]), Sz2=Si, k=2),
                 nota='n = 4; V previo = mediana de la célula (⚪), sin R_e; no decide solo: D2 se repite con el modelo simulado (J3-S del protocolo del examen)')
json.dump(out, open(os.path.join(AQUI, 'salida', 'pasivo.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: out[k] for k in ('observables', 'P3_D1', 'sens_rho_radio_mediano', 'D2')}, ensure_ascii=False, indent=1))
