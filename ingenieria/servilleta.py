# Ingeniero, 22/11/2026. Cuentas de servilleta de la Full del modelo (solo aritmética, sin simular).
# Valores: motor 2a173a72, config_corregido.json, PLAN §10.23 (sello y R pasiva), §12.23–26 (A 2–3 nS).
import math
ln, ex = math.log, math.exp
C1, C2, tau = 13.5, 581.21, 66.0            # pF, pF, ms
g1, g2 = C1 / tau, C2 / tau                   # nS (fuga de cada parte)
print(f"fugas: cercana {g1:.3f} nS, resto {g2:.3f} nS; C total {C1+C2:.1f} pF")
casos = {40: (749, 1859), 50: (600, 1499), 60: (501, 1256)}   # R pasiva y sello (MΩ), PLAN §10.23
for I, (Rp, Rs) in casos.items():
    G = 1000 / Rp - g1; gc = G * g2 / (g2 - G); gs = 1000 / Rs
    Reff = 1 / (1 / Rp + 1 / Rs) * 1                     # MΩ (aprox. estado estacionario, célula lineal)
    tf = C1 / (g1 + gc + gs)                              # ms, modo rápido visto desde el soma (resto quieto)
    # modos exactos del sistema 2x2 con sello
    a11, a12, a21, a22 = -(g1 + gc + gs) / C1, gc / C1, gc / C2, -(g2 + gc) / C2
    tr, det = a11 + a22, a11 * a22 - a12 * a21
    l1, l2 = (tr + math.sqrt(tr * tr - 4 * det)) / 2, (tr - math.sqrt(tr * tr - 4 * det)) / 2
    salto_rapido = I / (g1 + gc + gs)                     # mV que sube el soma en el modo rápido
    print(f"{I} pA: Rp {Rp} · sello {Rs} · gc {gc:.2f} nS (= {1000/gc:.0f} MΩ axial) · R efectiva {Reff:.0f} MΩ · ΔV {I*Reff/1000:.2f} mV"
          f" · τ rápida {-1/l1:.1f} ms · τ lenta {-1/l2:.1f} ms · salto rápido {salto_rapido:.1f} mV de {I*Reff/1000:.1f}")
# paradoja RC: isopotencial
Rcu, Ct = 613, C1 + C2
print(f"\nSi la célula fuera isopotencial: τ = R·C = {Rcu*Ct/1000:.0f} ms (con sello {435*Ct/1000:.0f} ms); a 50 ms subiría {100*(1-ex(-50/(435*Ct/1000))):.0f} % (real D4: ≈ 80 %)")
print(f"Con τ 66 ms y C {Ct:.0f} pF isopotencial: R = τ/C = {66/Ct*1000:.0f} MΩ (medida 613)")
# cable: λ con Rm de τ 66 ms
Rm = 66e-3 / 1e-6     # Ω·cm² (τ/Cm, Cm 1 µF/cm²)
for d_um in (0.2, 0.5, 1.0):
    for Ri in (100, 300):
        lam = math.sqrt(Rm * d_um * 1e-4 / (4 * Ri)) * 1e4   # µm
        print(f"  λ (d {d_um} µm, Ri {Ri} Ω·cm, Rm {Rm/1000:.0f} kΩ·cm²) = {lam:.0f} µm")
print("  (el lóbulo antenal mide ≈ 100 µm: con λ ≥ 300 µm el árbol sería casi isopotencial)")

# F: inactivación rápida del sodio (umbral = −ka ln h), h∞ normalizada a −63
hF = lambda V: 0.1 + 0.9 / (1 + ex((V + 41.4) / 4.8))
F = lambda V, ka=5.5: -ka * ln(hF(V) / hF(-63))
print(f"\nF∞: −63 {F(-63):.2f} · −45,3 {F(-45.3):.2f} · −30 {F(-30):.2f} · −23,6 {F(-23.6):.2f} · −17,6 {F(-17.6):.2f} · máx {5.5*ln(hF(-63)/0.1):.2f} mV; τ entrada 7 ms, salida 3,8 ms")
# C de uso: V½ = umbral − 5(c−1), k 5, ka 5; entrada 3,58 s
def Cuso(V, um, t=None, V0=-63, Vprev=-45.3, tent=3580.0):
    vh = um - 5 * 0.35; s = lambda v: 1 / (1 + ex((v - vh) / 5)); r = s(V) / s(V0)
    if t is None: return -5 * ln(r)
    r0 = s(Vprev) / s(V0); return -5 * ln(r + (r0 - r) * ex(-t / tent))
def Cabs(V, t=None, V0=-63, Vprev=-45.3, tent=3580.0, ka=5.5):
    s = lambda v: 1 / (1 + ex((v + 44.5) / 5.6)); r = s(V) / s(V0)
    if t is None: return -ka * ln(r)
    r0 = s(Vprev) / s(V0); return -ka * ln(r + (r0 - r) * ex(-t / tent))
for um in (-43, -42, -41):
    print(f"C uso (umbral base {um}): a −45,3 {Cuso(-45.3, um):.2f}; en la meseta −23,6 tras 0,3/1/2/4/6 s: " +
          " · ".join(f"{Cuso(-23.6, um, t*1000):.1f}" for t in (0.3, 1, 2, 4, 6)) + f" (∞ {Cuso(-23.6, um):.1f}) mV")
print("C absoluta: a −45,3 %.2f; meseta 0,3/1/2/4/6 s: %s (∞ %.1f)" % (Cabs(-45.3), " · ".join(f"{Cabs(-23.6, t*1000):.1f}" for t in (0.3, 1, 2, 4, 6)), Cabs(-23.6)))
print(f"C por disparo (1 ms a +20 con entrada 3,58 s): s × {ex(-1/3580):.5f} → {5*1/3580:.4f} mV por disparo; 100 disparos ≈ {5*100/3580:.2f} mV")
for um in (-43, -41):
    print(f"Umbral efectivo del modelo en la meseta 3C (umbral base {um}, uso): " + " · ".join(f"{t} s {um + F(-23.6) + Cuso(-23.6, um, t*1000):.1f}" for t in (0.05, 0.3, 1, 2, 4, 6)) + " mV (voltaje −23,6 ± 1,7)")

# A: SK. g = gA·Ca/(K+Ca), K 10, τCa 150 ms
for gA in (2, 3):
    g1sp = gA / 11; Ipa = g1sp * (-23.6 + 97.9)
    print(f"\nA {gA} nS: tras 1 disparo g {g1sp:.3f} nS → {Ipa:.1f} pA a −23,6 → salto rápido {Ipa/(g1+1.75+0.667):.1f} mV, estacionario ≤ {Ipa*0.435:.1f} mV; dura τCa 150 ms")
    for f in (1, 2, 5, 10, 30):
        Ca = f * 0.15; g = gA * Ca / (10 + Ca); print(f"   a {f} Hz: Ca medio {Ca:.2f} → g {g:.3f} nS → {g*74.3:.1f} pA → {g*74.3*0.435:.1f} mV (3C) / {g*(-39+84.9)*0.613:.1f} mV (Seki, −39)")

# D: bomba. gamma 0.07 mV/disparo, techo 23, τ 7 s; Kn = 328
gam, Imax, tN = 0.07, 23, 7.0
print(f"\nD: Kn {Imax/gam:.0f} disparos; régimen lineal: {gam} mV por disparo, se va con {tN} s")
for n, T in ((8, 6), (11, 3), (20, 2), (40, 3)):
    # tasa uniforme n en T s: N(T) = (n/T)·τ·(1 − e^(−T/τ))
    N = n / T * tN * (1 - ex(-T / tN)); print(f"   {n} disparos en {T} s → {gam*N:.2f} mV (sin sello) · {gam*N*0.72:.2f} mV (3C con sello)")
# escala física de gamma: carga de sodio por disparo
print("\nEscala de gamma (mV por disparo al principio) = R·Q_Na/(3·τ_bomba); Q_Na = eficiencia × C_que_dispara × 100 mV")
for Cact in (15, 50, 150, 595):
    for efi in (1.3, 3):
        Q = efi * Cact * 0.1       # pC
        for tb in (7, 15):
            print(f"   C activa {Cact:4d} pF · eficiencia {efi} · τ {tb:2d} s → {0.613e3*Q/3/(tb*1e3):.2f} mV/disparo")
print("   (larva, Pulver y Griffith 2010: 0,07–0,08 mV/disparo medido)")

# bajón y huella
print(f"\nBajón 4,6 mV en la zona, vuelve con τ rápida ≈ {C1/(g1+1.75+0.667):.1f} ms → área {4.6*C1/(g1+1.75+0.667):.0f} mV·ms; huella 1,5 mV en el soma, igual de corta")
# E
mE = lambda V: 1 / (1 + ex((-12.1 - V) / 11)); hE = lambda V: 1 / (1 + ex((V + 40) / 5))
for V in (-63, -45.3, -23.6):
    print(f"E a {V}: m∞h∞ {mE(V)*hE(V):.4f} → g {0.5535*(mE(V)*hE(V)-mE(-63)*hE(-63)):.4f} nS")

# Protocolo de Seki: escalones de 3 s desde −63,8 (corregido); potencial de base sin disparos −35…−15 sin corregir = −48,8…−28,8 corregido
print("\nSeki (corregido −13,8): F∞ y C(t) de uso (umbral base −42) por potencial de base")
for Vu in (-35, -30, -25, -20, -15):
    V = Vu - 13.8
    print(f"  {Vu} sin corr. ({V:.1f}): F∞ {F(V):.1f} · C uso 0,2/2/3 s {Cuso(V,-42,200,V0=-63,Vprev=-63.8):.2f}/{Cuso(V,-42,2000,V0=-63,Vprev=-63.8):.2f}/{Cuso(V,-42,3000,V0=-63,Vprev=-63.8):.2f} (∞ {Cuso(V,-42):.1f}) · C abs 2 s {Cabs(V,2000,Vprev=-63.8):.2f} (∞ {Cabs(V):.1f}) mV")
# Recuperación entre pulsos de Seki (11 s)
print(f"\nResto tras 11 s entre pulsos: bomba τ 7 s {ex(-11/7):.2f} · τ 15 s {ex(-11/15):.2f} · τ 20 s {ex(-11/20):.2f}; C (80 % 0,23 s + 20 % 5,1 s) {0.8*ex(-11/0.23)+0.2*ex(-11/5.1):.3f}; A (150 ms) {ex(-11/0.15):.1e}")
# Bomba después de una ráfaga: signo de la pendiente
for g in (0.07, 0.3, 1.0):
    for n in (2, 10):
        print(f"  bomba {g} mV/disp, {n} disparos al principio: pendiente media 0,5–2,9 s ≈ +{g*n*(ex(-0.5/7)-ex(-2.9/7))/2.4:.3f} mV/s (SUBE: se recupera)")
# Seki medido (lector, figuras/deriva_extra.json): +30 pA −0,78 mV/s (2 disparos); +50 pA −1,17 mV/s (10 disparos); 3C −0,05 ± 0,15
# Estadística de la tardía de Seki: 6 células × 0,2 s
for r in (0.14, 0.56, 1.9):
    lam = r * 6 * 0.2; print(f"  tardía {r} Hz en 6 células × 0,2 s = {lam:.2f} disparos esperados; P(0) = {ex(-lam):.2f}")
print(f"  1 disparo en una célula = {1/(6*0.2):.2f} Hz de media de población")
# Precisión: muestras independientes
for nombre, T, tc in (("D6 meseta 5,2 s", 5200, 60), ("D13 antes 1,8 s", 1760, 60)):
    N = T / (2 * tc); print(f"  {nombre}: ≈ {N:.0f} muestras independientes → error relativo de la sd ≈ {100/math.sqrt(2*N):.0f} %")
print(f"  Probabilidad de que un modelo PERFECTO pase 10 dianas independientes al 5–95 %: {0.9**10:.2f}; con 6 efectivas {0.9**6:.2f}")
