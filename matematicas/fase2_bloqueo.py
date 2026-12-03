# matematicas/fase2_bloqueo.py — matemático del Equipo Full, 22/11/2026.
# Análisis (NO simula la neurona en el tiempo; solo equilibrios, jacobianos y cuentas de corriente) del bloqueo de la fase 2:
# tras el primer disparo el soma no se repolariza. Ecuaciones copiadas de motor2/parametros-full2.json (tabla b0672785) y de full2.js.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I matematicas/fase2_bloqueo.py
import json, math, sys, os
import numpy as np

E = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.load(open(os.path.join(E, 'motor2', 'parametros-full2.json')))
ENA, EL, TAUL = 45.0, -63.0, 66.0
EK_SEKI, EK_3C = -84.9, -97.9
C = dict(s=13.5, z=2.44, r=581.2)
GT = 1000 / 51.0           # tallo cuerpo–zona (nS)
CORR = 13.8

def boltz(V, vh, k): return 1 / (1 + np.exp((vh - V) / k))

# ---------------- curvas (Para con m de la tabla: g∞ = Boltzmann(vh_m, ka); variantes de m)
class Para:
    def __init__(s, vm=-25.0, ka=4.3, hv=(-40.0, 6.0, 4.6), sv=(-44.5, 5.6), P=0.0, mGunay=False, tauL=3580.0):
        s.vm, s.ka, s.hv, s.sv, s.P, s.mG = vm, ka, hv, sv, P, mGunay
        s.tau1, s.tau2 = 230 * tauL / 5100, tauL
    def m3(s, V):   # g∞ = m∞³
        if s.mG: return boltz(V, -29.13, 8.92) ** 3
        return boltz(V, s.vm, s.ka)
    def minf(s, V): return s.m3(V) ** (1 / 3)
    def hinf(s, V): return boltz(V, s.hv[0], -s.hv[1])
    def sinf(s, V): return boltz(V, s.sv[0], -s.sv[1])
    def taum(s, V): return 0.13 + 3.43 / (1 + np.exp((V + 45.35) / 5.98))
    def tauh(s, V):
        V = np.asarray(V, float); hi = 0.36 + np.exp(-(V + 20.65) / 10.47)
        la, lb = math.log(0.36 + math.exp(-(-30 + 20.65) / 10.47)), math.log(s.hv[2])
        mid = np.exp(lb + (V + 70) / 40 * (la - lb))
        return np.where(V >= -30, hi, np.where(V <= -70, s.hv[2], mid))
    def avail(s, h, s1, s2): return s.P + (1 - s.P) * h * (0.81 * s1 + 0.19 * s2)

# potasios (Gunay Ks / Kf; Shaker k 11, Shal k 6)
def ninf(V): return boltz(V, -12.85, 19.91)
def taun(V): return 2.03 + 1.96 / (1 + np.exp((V - 29.83) / 3.32))
def ainf(V): return boltz(V, -17.55, 7.27)
def taua(V): return 1.94 + 2.66 / (1 + np.exp((V - 8.12) / 7.96))
def binf(V, k): return boltz(V, -45.0, -k)
def taub(V): return 1.79 + 515.8 / (1 + np.exp((V + 147.4) / 28.66))

class Celula:
    """3 compartimentos: cuerpo (s) – tallo GT – zona (z) – unión gu – ramas (r). Densidades en nS/pF salvo A (nS total)."""
    def __init__(c, para, gNa, gKdr, gu, A=3.0, cA=0.0, shabS=0.07, shkS=0.041, shkZ=0.041, shalS=0.0975, EK=EK_SEKI, Rs=None, Esello=0.0):
        c.p, c.gNa, c.gKdr, c.gu, c.EK = para, gNa * C['z'], gKdr * C['z'], gu, EK
        c.gShabS, c.gShkS, c.gShkZ, c.gShalS = shabS * C['s'], shkS * C['s'], shkZ * C['z'], shalS * C['s']
        a = A / (C['s'] + C['z']); q = cA / (10 + cA)        # pieza A: g·c/(K + c), c = disparos (salto 1, τ 150 ms)
        c.gAS, c.gAZ = a * C['s'] * q, a * C['z'] * q
        c.gL = {k: C[k] / TAUL for k in C}
        c.gs = 0.0 if Rs is None else 1000.0 / Rs; c.Es = Esello
    # corrientes iónicas estacionarias (todas las compuertas en su ∞; s congelada o en ∞)
    def Iz(c, V, s1=None, s2=None):
        p = c.p; s1 = p.sinf(V) if s1 is None else s1; s2 = p.sinf(V) if s2 is None else s2
        INa = c.gNa * p.m3(V) * p.avail(p.hinf(V), s1, s2) * (V - ENA)
        IK = (c.gKdr * ninf(V) ** 4 + c.gShkZ * ainf(V) ** 4 * binf(V, 11) + c.gAZ) * (V - c.EK)
        return INa + IK + c.gL['z'] * (V - EL), INa, IK
    def Is(c, V):
        IK = (c.gShabS * ninf(V) ** 4 + c.gShkS * ainf(V) ** 4 * binf(V, 11) + c.gShalS * ainf(V) ** 4 * binf(V, 6) + c.gAS) * (V - c.EK)
        return IK + c.gL['s'] * (V - EL) + c.gs * (V - c.Es)
    def Iapp_de_Vz(c, Vz, s1=None, s2=None):
        """Corriente en el electrodo (cuerpo) que deja la zona en Vz en equilibrio; devuelve (I, Vs, Vr)."""
        gr = c.gL['r']; Vr = (c.gu * Vz + gr * EL) / (c.gu + gr)
        Iz = c.Iz(Vz, s1, s2)[0] + c.gu * (Vz - Vr)
        Vs = Vz + Iz / GT
        return c.Is(Vs) + GT * (Vs - Vz), Vs, Vr

    # ---------------- sistema rápido completo (para estabilidad): s1, s2 y cA congelados
    # estado: Vs, Vz, Vr, m, h, nZ, aZ, bZ, nS, aS, bS, aL, bL
    def rhs(c, x, I, s1, s2):
        Vs, Vz, Vr, m, h, nZ, aZ, bZ, nS, aS, bS, aL, bL = x; p = c.p
        INa = c.gNa * m ** 3 * p.avail(h, s1, s2) * (Vz - ENA)
        IKz = (c.gKdr * nZ ** 4 + c.gShkZ * aZ ** 4 * bZ + c.gAZ) * (Vz - c.EK)
        IKs = (c.gShabS * nS ** 4 + c.gShkS * aS ** 4 * bS + c.gShalS * aL ** 4 * bL + c.gAS) * (Vs - c.EK)
        dVs = (I - IKs - c.gL['s'] * (Vs - EL) - c.gs * (Vs - c.Es) - GT * (Vs - Vz)) / C['s']
        dVz = (-INa - IKz - c.gL['z'] * (Vz - EL) - GT * (Vz - Vs) - c.gu * (Vz - Vr)) / C['z']
        dVr = (-c.gL['r'] * (Vr - EL) - c.gu * (Vr - Vz)) / C['r']
        return np.array([dVs, dVz, dVr,
            (p.minf(Vz) - m) / p.taum(Vz), (p.hinf(Vz) - h) / p.tauh(Vz),
            (ninf(Vz) - nZ) / taun(Vz), (ainf(Vz) - aZ) / taua(Vz), (binf(Vz, 11) - bZ) / taub(Vz),
            (ninf(Vs) - nS) / taun(Vs), (ainf(Vs) - aS) / taua(Vs), (binf(Vs, 11) - bS) / taub(Vs),
            (ainf(Vs) - aL) / taua(Vs), (binf(Vs, 6) - bL) / taub(Vs)])
    def estado_eq(c, Vz, s1, s2):
        I, Vs, Vr = c.Iapp_de_Vz(Vz, s1, s2); p = c.p
        return I, np.array([Vs, Vz, Vr, p.minf(Vz), p.hinf(Vz), ninf(Vz), ainf(Vz), binf(Vz, 11), ninf(Vs), ainf(Vs), binf(Vs, 11), ainf(Vs), binf(Vs, 6)])
    def autovalores(c, Vz, s1, s2):
        if s1 is None: s1 = s2 = c.p.sinf(Vz)   # s congelada en su ∞ (estabilidad del sistema rápido)
        I, x = c.estado_eq(Vz, s1, s2); n = len(x); J = np.zeros((n, n))
        for j in range(n):
            d = 1e-6 * max(1, abs(x[j])); xp = x.copy(); xm = x.copy(); xp[j] += d; xm[j] -= d
            J[:, j] = (c.rhs(xp, I, s1, s2) - c.rhs(xm, I, s1, s2)) / (2 * d)
        return I, x, np.linalg.eigvals(J)

def equilibrios(cel, I, s1, s2, Vz=np.arange(-90, 30, 0.01)):
    f = np.array([cel.Iapp_de_Vz(v, s1, s2)[0] for v in Vz]) - I
    out = []
    for i in np.where(np.sign(f[:-1]) != np.sign(f[1:]))[0]:
        a, b = Vz[i], Vz[i + 1]
        for _ in range(60):
            mm = (a + b) / 2; fm = cel.Iapp_de_Vz(mm, s1, s2)[0] - I
            if np.sign(fm) == np.sign(f[i]): a = mm
            else: b = mm
        v = (a + b) / 2; _, x, ev = cel.autovalores(v, s1, s2)
        out.append(dict(Vz=v, Vs=x[0], Vr=x[2], estable=bool(np.all(ev.real < 0)), lmax=float(ev.real.max()),
                        complejo=bool(abs(ev[np.argmax(ev.real)].imag) > 1e-9)))
    return out

# ---------------- curvas en rejilla (rápidas, vectorizadas)
VZ = np.arange(-100, 25, 0.02)
def curva(cel, s1=None, s2=None):
    I, Vs, Vr = cel.Iapp_de_Vz(VZ, s1, s2); return I, Vs

def pasivo3C(fabrica, Ipaso=50.0, Vantes=-45.3, dV=21.75):
    """Misma cuenta que rPasivaPara / pasivoBanco (estacionario, todo en su ∞, EK 3C): busca la unión zona–ramas (nS) y el sello Rs (MΩ, hacia 0 mV)
    que dan D1 −45,3 y ΔV 21,75 a 50 pA. fabrica(gu) → Celula. Devuelve dict o None si es imposible."""
    def dv(gu):
        I, Vs = curva(fabrica(gu))
        if np.any(np.diff(Vs) <= 0): return None
        I0 = np.interp(Vantes, Vs, I)
        if I0 <= 0: return None                         # la célula no necesita sello hacia 0 mV: imposible
        gs = I0 / (0 - Vantes)                          # nS
        r = I + gs * Vs - (I0 + gs * Vantes) - Ipaso      # residuo del escalón
        k = np.where((Vs > Vantes) & (r >= 0))[0]
        if not len(k): return None
        j = k[0]; Vp = Vs[j - 1] + (Vs[j] - Vs[j - 1]) * (-r[j - 1]) / (r[j] - r[j - 1])
        return Vp - Vantes, 1000 / gs
    gs_ = np.logspace(-3, 3, 97); prev = None
    for g in gs_:
        x = dv(g)
        if x is None: prev = None; continue
        if prev is not None and prev[1][0] > dV >= x[0]:
            lo, hi = prev[0], g
            for _ in range(40):
                m = math.sqrt(lo * hi); y = dv(m)
                if y is None: break
                if y[0] > dV: lo = m
                else: hi = m
            y = dv(math.sqrt(lo * hi))
            if y: return dict(gu=math.sqrt(lo * hi), Rs=y[1])
        prev = (g, x)
    return None

def rodilla(cel, s1, s2):
    """Pliegue inferior del I–V rápido (s congelada): máximo local de I en la rama de reposo. Devuelve (I, Vs) o None si el I–V es monótono."""
    I, Vs = curva(cel, s1, s2); d = np.diff(I)
    k = np.where((d[:-1] > 0) & (d[1:] <= 0))[0]
    if not len(k): return None
    j = k[0] + 1; return I[j], Vs[j]

def rama_alta(cel, I0, s1, s2, Vmin=-40):
    """Equilibrios con Vs > Vmin a la corriente I0 y su estabilidad."""
    return [e for e in equilibrios(cel, I0, s1, s2, Vz=np.arange(-70, 20, 0.05)) if e['Vs'] > Vmin]
