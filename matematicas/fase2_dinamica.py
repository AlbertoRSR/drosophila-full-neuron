# Matemático, fase 2 (22/11/2026). Cuentas de apoyo de informes/matematicas-fase2-regla.md §3.
# NO simula el motor: álgebra (curvas de Boltzmann, regla del umbral de Platkiewicz-Brette 2011)
# y una cuenta de potencia de la «pausa» con un proceso de Poisson de tasa decreciente.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I matematicas/fase2_dinamica.py
import numpy as np

def boltz_inact(V, Vh, k):           # fracción disponible, 1/(1+exp((V-Vh)/k))
    return 1.0 / (1.0 + np.exp((V - Vh) / k))

# Datos de entrada (voltajes CORREGIDOS)
H = {'ODowd silvestre (-40/6,0)': (-40.0, 6.0), 'ODowd una celula (-48/5,9)': (-48.0, 5.9),
     'DUM rapida (-41/9,7)': (-41.0, 9.7)}
S = {'Wang DmNav9-1 (-44,5/5,6)': (-44.5, 5.6), 'Wang +TEH1 (-60,2/5,0)': (-60.2, 5.0),
     'DUM lenta (-70/10,5)': (-70.0, 10.5)}
V_REPOSO = -63.8      # reposo de Seki (corregido), tambien ~ reposo de la Full sin sello (-60/-62)
V_SELLO = -45.3       # D1
V_MESETA = -23.57     # D3
V_D11 = -17.6         # D11
SEKI_UMBRAL = -22.2 - 13.8   # Seki Tabla 1, corregido (-36,0)

print('1) Disponibilidad en equilibrio h_inf * s_inf')
for hn, (hv, hk) in H.items():
    for sn, (sv, sk) in S.items():
        row = []
        for V in (V_REPOSO, V_SELLO, -28.0, V_MESETA, V_D11):
            row.append(boltz_inact(V, hv, hk) * boltz_inact(V, sv, sk))
        print(f'  {hn:28s} x {sn:26s}: ' + ' '.join(f'{x:8.4f}' for x in row))
print('   (columnas: -63,8 · -45,3 · -28 · -23,6 · -17,6 mV)')

print('\n2) Curso del umbral en la 3C (regla theta = V_T - k_a ln(h*s)), con O\'Dowd -40/6 y Wang -44,5/5,6')
hv, hk = H['ODowd silvestre (-40/6,0)']; sv, sk = S['Wang DmNav9-1 (-44,5/5,6)']
for ka in (3.0, 4.3, 5.0):
    # V_T desde Seki: primer disparo desde el reposo, h equilibrada al voltaje del trazo, s ~ s(reposo)
    VT = SEKI_UMBRAL + ka * np.log(boltz_inact(SEKI_UMBRAL, hv, hk) * boltz_inact(V_REPOSO, sv, sk))
    for tau in (2.33, 3.58, 10.0):
        s0 = boltz_inact(V_SELLO, sv, sk); sinf = boltz_inact(V_MESETA, sv, sk)
        out = []
        for t in (0.2, 1.0, 1.43, 2.0, 3.0, 4.0, 6.0):
            s = sinf + (s0 - sinf) * np.exp(-t / tau)
            th = VT - ka * np.log(boltz_inact(V_MESETA, hv, hk) * s)
            out.append(V_MESETA - th)
        print(f'  k_a {ka:3.1f}  V_T {VT:6.1f}  tau_s {tau:5.2f} s  hueco V-theta (mV) a 0,2·1·1,43·2·3·4·6 s: '
              + ' '.join(f'{x:+5.1f}' for x in out))
    # sin sello (desde el reposo): cuanto mas hueco al principio
    s0r = boltz_inact(V_REPOSO, sv, sk)
    th0 = VT - ka * np.log(boltz_inact(V_MESETA, hv, hk) * s0r)
    print(f'           desde el reposo -63,8 (sin sello), a t~0: hueco {V_MESETA - th0:+5.1f} mV')

print('\n3) D11: subida lenta a -17,6 (h sigue al voltaje en ms; s congelada). Pendiente dtheta/dV solo con sodio:')
for ka in (3.0, 4.3, 5.0):
    hm = boltz_inact(V_MESETA, hv, hk); h11 = boltz_inact(V_D11, hv, hk)
    dth = ka * np.log(hm / h11)          # cuanto sube el umbral al pasar de -23,6 a -17,6
    falta = (V_D11 - V_MESETA) - dth     # lo que gana el voltaje al umbral
    ratio = np.exp(falta / ka)           # factor de conductancia total que lo compensaria
    print(f'  k_a {ka:3.1f}: el umbral sube {dth:4.1f} mV por {V_D11 - V_MESETA:3.1f} mV de voltaje '
          f'(pendiente {dth / (V_D11 - V_MESETA):4.2f}); el voltaje gana {falta:4.1f} mV; '
          f'para compensarlo con potasio, g_total(-17,6)/g_total(-23,6) >= {ratio:4.2f}')

print('\n4) Potencia de la «pausa» (0 disparos en 1,01-2,0 s) bajo un Poisson de tasa a*exp(-t/tau), MLE con los 8 disparos')
t = np.array([0.169, 0.594, 0.87, 1.004, 2.081, 2.885, 4.222, 5.981]); T = 6.0
best = None
for tau in np.linspace(0.3, 50, 5000):
    I = tau * (1 - np.exp(-T / tau)); a = len(t) / I
    ll = len(t) * np.log(a) - t.sum() / tau - a * I
    if best is None or ll > best[0]:
        best = (ll, a, tau)
ll, a, tau = best
lam_int = a * tau * (np.exp(-1.01 / tau) - np.exp(-2.0 / tau))
ll_const = len(t) * np.log(len(t) / T) - len(t)
print(f'  MLE: a {a:4.2f} /s, tau {tau:5.2f} s; log-verosimilitud {ll:6.2f} frente a tasa constante {ll_const:6.2f}')
print(f'  P(0 disparos en 1,01-2,0 s) = {np.exp(-lam_int):4.2f}; con tasa constante 8/6: {np.exp(-(8/6)*0.99):4.2f}')
rng = np.random.default_rng(1)
n = 20000; gaps = 0
for _ in range(n):
    # adelgazamiento (thinning) de un Poisson de tasa a
    k = rng.poisson(a * T); ts = np.sort(rng.uniform(0, T, k))
    ts = ts[rng.uniform(0, 1, k) < np.exp(-ts / tau)]
    if len(ts) >= 2 and np.max(np.diff(np.concatenate(([0.0], ts)))) >= 1.077:
        gaps += 1
print(f'  P(algún hueco >= 1,08 s entre disparos, contando desde t=0) = {gaps / n:4.2f}')

print('\n5) Tensión Seki/3C con UNA sola s: subida del umbral por s a los 2 s en Seki (desde -63,8 a -38,8 = -25 sin corregir)')
for sn, (sv, sk) in S.items():
    s0 = boltz_inact(V_REPOSO, sv, sk); si = boltz_inact(-38.8, sv, sk)
    for tau in (0.5, 1.0, 3.58):
        s2 = si + (s0 - si) * np.exp(-2.0 / tau)
        print(f'  {sn:26s} tau {tau:4.2f} s: k_a 4,3 -> {4.3 * np.log(s0 / s2):4.1f} mV a 2 s (máximo en equilibrio {4.3 * np.log(s0 / si):4.1f})')
print('\n6) Dos velocidades en la 3C (k_a 4,3): h de -45,3 a -23,6 y s de -45,3 a -23,6 (equilibrio)')
for hn, (hv, hk) in H.items():
    print(f'  h {hn:28s}: +{4.3 * np.log(boltz_inact(V_SELLO, hv, hk) / boltz_inact(V_MESETA, hv, hk)):4.1f} mV en ms')
for sn, (sv, sk) in S.items():
    print(f'  s {sn:28s}: +{4.3 * np.log(boltz_inact(V_SELLO, sv, sk) / boltz_inact(V_MESETA, sv, sk)):4.1f} mV en segundos')
