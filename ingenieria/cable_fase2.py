# equipo/ingenieria/cable_fase2.py (ingeniero, 22/11/2026). Fase 2: con la GEOMETRÍA MEDIDA de la 7178 y el pasivo en vigor, calcula (sin ajustar nada):
#  (A) caída de voltaje LENTO (continua) entre el cuerpo (soma) y la zona de disparo (SIZ, final del tallo), con la corriente entrando por el soma (electrodo)
#      y por las ramas (sinapsis);
#  (B) atenuación del DISPARO desde la SIZ hasta el soma (cociente de alturas de pico), para disparos de varias anchuras.
# Modelo: soma (bola) — tallo como CABLE de verdad (60 µm, diámetro 1,4 µm, 30 trozos) — SIZ al final del tallo — ramas (bloque C_T con su fuga) unidas a la SIZ por gZT.
# Datos: tallo 6–66 µm, radio mediano 0,70 µm 🟡 (lecturas/geometria-7178.md); Ri 103 / 164 / 266 Ω·cm 🟢 en PN (Gouwens 2009; ⚪ en LN); Cm 1 µF/cm² y τ 66 ms
# (decisiones en vigor) → Rm = 66 kΩ·cm² uniforme ⚪; soma: 13,5 pF (parte cercana del modelo en vigor) o 4,8 pF (bola de radio 6,16 µm 🟡); ramas 581,2 pF;
# gZT 1,19 / 1,64 / 2,13 nS (la unión que hoy despeja rTotal a 40/50/60 pA, informes/h1-geometria.md y PLAN §10.23).
# Solo aritmética (Python puro: la red es una cadena, sistema tridiagonal); se corre directo: python3 ingenieria/cable_fase2.py > ingenieria/cable_fase2.log
import math
class _np:
    pi = math.pi
    sqrt = staticmethod(math.sqrt)
    exp = staticmethod(math.exp)
np = _np
TAU = 66.0          # ms
CM = 1.0            # µF/cm²
RM = TAU / CM * 1e3 # Ω·cm²  (τ = Rm·Cm → 66 ms / 1 µF/cm² = 66 000 Ω·cm²)
L_um, D_um, NSEG = 60.0, 1.4, 30
CT = 581.2

def red(Ri, CS, gZT):
    """Cadena: nodo 0 = soma, 1..NSEG = tallo (el último es la SIZ), NSEG+1 = ramas. Devuelve diagonal G (nS), uniones g (nS) entre k y k+1, C (pF)."""
    dx = L_um / NSEG * 1e-4; a = D_um / 2 * 1e-4
    area = math.pi * D_um * 1e-4 * dx
    c_seg = CM * area * 1e6; g_seg = area / RM * 1e9; g_ax = (math.pi * a * a / (Ri * dx)) * 1e9
    n = NSEG + 2
    C = [CS] + [c_seg] * NSEG + [CT]
    gl = [CS / TAU] + [g_seg] * NSEG + [CT / TAU]
    gu = [g_ax] * NSEG + [gZT]          # gu[k] une k y k+1 (soma→1.º trozo: un trozo entero de cable)
    Rax = Ri * L_um * 1e-4 / (math.pi * a * a) / 1e6
    return gl, gu, C, Rax, c_seg * NSEG

def thomas(a, b, c, d):   # a: subdiagonal (a[0] no se usa), b: diagonal, c: superdiagonal, d: lado derecho
    n = len(b); cp = [0.0] * n; dp = [0.0] * n
    cp[0] = c[0] / b[0] if n > 1 else 0; dp[0] = d[0] / b[0]
    for k in range(1, n):
        m = b[k] - a[k] * cp[k - 1]
        cp[k] = c[k] / m if k < n - 1 else 0; dp[k] = (d[k] - a[k] * dp[k - 1]) / m
    x = [0.0] * n; x[-1] = dp[-1]
    for k in range(n - 2, -1, -1): x[k] = dp[k] - cp[k] * x[k + 1]
    return x

def continua(gl, gu, nodo_in, I=1.0):
    n = len(gl)
    b = [gl[k] + (gu[k - 1] if k > 0 else 0) + (gu[k] if k < n - 1 else 0) for k in range(n)]
    a = [0.0] + [-gu[k - 1] for k in range(1, n)]; c = [-gu[k] for k in range(n - 1)] + [0.0]
    d = [0.0] * n; d[nodo_in] = I
    return thomas(a, b, c, d)          # pA / nS = mV

def disparo(gl, gu, C, ancho, dt=0.002):
    """SIZ (nodo NSEG) fijada con un pulso gaussiano de 1 mV y semianchura `ancho` ms; nodos libres 0..NSEG-1 (soma y tallo). Devuelve el pico en el soma."""
    n = NSEG
    G = [gl[k] + (gu[k - 1] if k > 0 else 0) + gu[k] for k in range(n)]   # el último libre está unido a la SIZ por gu[n-1]
    sig = ancho / 2.3548; t0 = -6 * sig - 2; nt = int((12 * sig + 10) / dt)
    vz = lambda t: math.exp(-0.5 * (t / sig) ** 2)
    v = [0.0] * n; pico = 0.0
    for k in range(1, nt):
        t = t0 + k * dt; fz = 0.5 * (vz(t) + vz(t - dt))
        a = [0.0] + [-0.5 * gu[j - 1] for j in range(1, n)]; c = [-0.5 * gu[j] for j in range(n - 1)] + [0.0]
        b = [C[j] / dt + 0.5 * G[j] for j in range(n)]
        d = []
        for j in range(n):
            x = (C[j] / dt - 0.5 * G[j]) * v[j]
            if j > 0: x += 0.5 * gu[j - 1] * v[j - 1]
            if j < n - 1: x += 0.5 * gu[j] * v[j + 1]
            if j == n - 1: x += gu[j] * fz
            d.append(x)
        v = thomas(a, b, c, d); pico = max(pico, v[0])
    return pico

print('Cable de la Full (7178) para la fase 2 · Rm %.0f Ω·cm² (τ 66 ms, Cm 1) · tallo %g µm × Ø %g µm en %d trozos · ramas %g pF' % (RM, L_um, D_um, NSEG, CT))
lam = np.sqrt(RM * D_um * 1e-4 / (4 * 164)) * 1e4
print('λ en continua del tallo con Ri 164: %.0f µm → el tallo mide %.2f λ' % (lam, L_um / lam))
for f in (100, 300, 1000):
    wt = 2 * np.pi * f * TAU / 1000
    print('  λ a %4d Hz: %.0f µm (%.2f λ)' % (f, lam * np.sqrt(2 / (1 + np.sqrt(1 + wt * wt))), L_um / (lam * np.sqrt(2 / (1 + np.sqrt(1 + wt * wt))))))
print()
print('(A) VOLTAJE LENTO. Cociente (V_SIZ − V0)/(V_soma − V0) en continua y caída soma→SIZ en la meseta de la 3C (soma −23,6, reposo V0 −63 ⇒ 39,4 mV por encima)')
print('    Ri    C_soma  gZT  | R tallo MΩ | entrada por SOMA: SIZ/soma · caída mV | entrada por RAMAS: SIZ/soma · ramas/soma | Rin soma MΩ')
for Ri in (103, 164, 266):
    for CS in (13.5, 4.8):
        for gZT in (1.19, 1.64, 2.13):
            gl, gu, C, Rax, Ctallo = red(Ri, CS, gZT)
            v = continua(gl, gu, 0); r = v[NSEG] / v[0]
            w = continua(gl, gu, NSEG + 1); r2 = w[NSEG] / w[0]; r3 = w[-1] / w[0]
            print('   %4d  %5.1f  %4.2f |   %5.1f    |        %.4f  · %5.2f mV          |        %.4f · %.2f              | %6.0f' % (Ri, CS, gZT, Rax, r, 39.4 * (1 - r), r2, r3, v[0] * 1000))
print()
print('(B) DISPARO. Altura del disparo en el soma ÷ altura en la SIZ (SIZ fijada con un pulso gaussiano; el soma y las ramas, pasivos)')
print('    Ri    C_soma | semianchura 0,5 ms · 1,0 ms · 2,0 ms  | τ soma–tallo (ms)')
for Ri in (103, 164, 266):
    for CS in (13.5, 4.8):
        gl, gu, C, Rax, Ctallo = red(Ri, CS, 1.64)
        p = [disparo(gl, gu, C, a) for a in (0.5, 1.0, 2.0)]
        print('   %4d  %5.1f  |      %.2f       · %.2f   · %.2f    |  %.2f' % (Ri, CS, *p, (CS + Ctallo / 2) * Rax / 1000))
print()
print('Lectura: el soma y las ramas son pasivos aquí (sin Shal/Shab en el soma); con canales abiertos en el soma la atenuación del disparo sería algo mayor.')
