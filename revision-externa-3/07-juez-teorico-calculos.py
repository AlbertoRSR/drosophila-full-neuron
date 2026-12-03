# 07-juez-teorico-calculos.py — cálculos pequeños del juez teórico (revisión externa 3).
# Solo Python estándar; < 20 s. NO simula la Full ni la red: (1) umbral dinámico del sodio de la v3
# por la aproximación de Platkiewicz y Brette (2010), (2) un JUGUETE de "umbral que persigue al voltaje"
# con números puestos a mano (no ajustados) para enseñar qué tipo de dinámica hace falta.
import math, random

def boltz_inact(V, vh, k): return 1.0/(1.0+math.exp(min(50.0,(V-vh)/k)))

# ---------- (1) Umbral dinámico del sodio de la v3 (curvas de parametros.json) ----------
# h O'Dowd (V½ −40, k 6); s Wang (V½ −44,5, k 5,6); activación k_a = 4,3 mV.
# Platkiewicz-Brette: θ(V) ≈ θ_ref − k_a·ln( h∞(V)s∞(V) / h∞s∞(V_ref) ).
# θ_ref: umbral con el sodio como en reposo. Se toma −50 mV (pliegue en el soma desde −65, m3-estado-estacionario §5).
ka = 4.3
def hs(V): return boltz_inact(V,-40,6)*boltz_inact(V,-44.5,5.6)
theta_ref, Vref = -50.0, -65.0
print("(1) Sodio de la v3: disponibilidad y umbral estacionario (aprox. Platkiewicz-Brette)")
print("  V(mV)  h·s     umbral θ∞(V)  hueco θ∞−V   pendiente dθ∞/dV")
for V in [-65,-60,-55,-50,-47.5,-45.3,-42,-40,-35,-30,-23.6,-20,-15]:
    th = theta_ref - ka*math.log(hs(V)/hs(Vref))
    d = 0.01; sl = (-ka*math.log(hs(V+d)/hs(Vref)) + ka*math.log(hs(V-d)/hs(Vref)))/(2*d)
    print(f"  {V:6.1f} {hs(V):7.4f}   {th:8.1f}     {th-V:8.1f}      {sl:5.2f}")
print("  Límite de pendiente a voltajes altos: k_a/k_h + k_a/k_s =", round(ka/6+ka/5.6,2))

# ---------- (2) Juguete: integra-y-dispara exponencial con umbral dinámico ----------
# τ_m dV/dt = −(V−E_L) + Δ_T·exp((V−θ)/Δ_T) + R·I(t) + ruido(OU)
# θ = θ0 + F + S1 + S2 + A
#   F : parte RÁPIDA del umbral (inactivación rápida h del sodio), τ_F 10 ms, F∞(V)
#   S1, S2 : parte LENTA (inactivación lenta s), τ 200 ms (80 %) y 3 s (20 %), S∞(V)
#   A : lo que se acumula con cada disparo (+δθ por disparo, se va con τ_A)
# Variantes (números puestos A MANO, no ajustados; solo para ver la forma de la dinámica):
#   FIJO:      F∞ = S∞ = 0 (umbral fijo en θ0: integrador clásico, como un integra-y-dispara)
#   SODIO_V3:  F∞ + S∞ = curva de Platkiewicz-Brette del sodio de la v3 (de (1)), repartida 50/50
#   PERSIGUE:  θ0 = −54,5; F∞ = 0,45·softplus(V+55); S∞ = 18 mV · sigmoide((V+50)/4)  [θ0 elegido entre 4 tanteos MIRANDO la 3C: es ajuste, no prueba]: el umbral apenas se mueve en reposo,
#              sube deprisa entre −55 y −42 y luego persigue al voltaje con pendiente ≈ 0,45 (hueco ≈ 3–5 mV en la meseta)
def softplus(x, w=2.0): return w*math.log1p(math.exp(min(50.0, x/w)))
def sig(x): return 1.0/(1.0+math.exp(-max(-50.0, min(50.0, x))))
def v3_total(V): return - ka*math.log(max(hs(V),1e-12)/hs(Vref))
VARIANTES = {
 'FIJO (integrador clásico)':        dict(th0=-50.0, F=lambda V: 0.0,                   S=lambda V: 0.0),
 'SODIO_V3 (curva de la v3)':        dict(th0=-50.0, F=lambda V: 0.5*v3_total(V),        S=lambda V: 0.5*v3_total(V)),
 'PERSIGUE (umbral que acompaña)':   dict(th0=-54.5, F=lambda V: 0.45*softplus(V+55.0),  S=lambda V: 18.0*sig((V+50.0)/4.0)),
}

def corre(var, I_fn, T, R=200.0, EL=-62.0, sigma=2.4, semilla=1, dt=0.1, I_hold=0.0, espera=0.0):
    rnd = random.Random(semilla)
    taum, DT, tauF, tauS1, tauS2, dth, tauA = 20.0, 1.5, 10.0, 200.0, 3000.0, 0.5, 1000.0
    Vpk, tauruido = 0.0, 20.0
    th0, Finf, Sinf = var['th0'], var['F'], var['S']
    V = EL + R*I_hold/1000.0; F = Finf(V); S1 = S2 = Sinf(V); A = 0.0; x = 0.0
    k = math.sqrt(2*dt/tauruido)*sigma
    picos = []; suma = 0.0; n = 0; refr = 0.0; antes = 0
    t = -espera
    while t < T:
        I = I_hold + I_fn(t)            # pA
        x += -x*dt/tauruido + k*rnd.gauss(0,1)
        th = th0 + F + 0.8*S1 + 0.2*S2 + A
        if refr > 0: refr -= dt
        else:
            dV = (-(V-EL) + DT*math.exp(min(20.0,(V-th)/DT)) + R*I/1000.0 + x)/taum
            V = min(Vpk, V + dt*dV)
        Vs = min(V, th)                  # la acomodación sigue al voltaje subumbral, no al disparo
        F  += dt*(Finf(Vs)-F)/tauF; S1 += dt*(Sinf(Vs)-S1)/tauS1; S2 += dt*(Sinf(Vs)-S2)/tauS2
        A  += -dt*A/tauA
        if V >= Vpk:
            if t >= 0: picos.append(round(t/1000.0,3))
            elif t >= -1000: antes += 1
            V = th - 6.0; A += dth; refr = 2.0
        if t > 300 and refr <= 0: suma += V; n += 1
        t += dt
    return picos, (suma/n if n else float('nan')), antes

print("\n(2) Juguete (números a mano, NO ajustados). R 200 MΩ, reposo −62, ruido de entrada σ 2,4 mV (τ 20 ms; ≈ 1,7 mV en el voltaje, como D6 de la 3C)")
print("    Real: 3C 8 disparos en 6 s (4 tras la mitad), primero a 0,17 s, callada antes; Salman F–I media 0,17/0,54/1,36; olor: ráfaga y luego ≈ 10 → 4 → 0–1 Hz")
for nombre, var in VARIANTES.items():
    print(f"\n  --- {nombre} ---")
    for V in (-62,-45.3,-23.6):
        th = var['th0']+var['F'](V)+var['S'](V)
        print(f"     umbral estacionario a {V:6.1f} mV: {th:6.1f} (hueco {th-V:5.1f} mV)")
    p,_,_ = corre(var, lambda t: 0.0, 3000.0, semilla=7)
    print(f"  reposo 3 s: {len(p)} disparos")
    for s in (1,2,3):
        p,m,antes = corre(var, lambda t: 100.0 if 0<=t<6000 else 0.0, 6000.0, I_hold=83.5, espera=15000.0, semilla=s)
        mitad = sum(1 for q in p if q>=3.0)
        print(f"  3C (15 s a −45,3 y 6 s de escalón) semilla {s}: en el último s antes {antes}; {len(p):3d} disparos (tras la mitad {mitad}); meseta {m:6.1f} mV; tiempos {p[:10]}")
    fi = []
    for I in (100,200,350):
        tot = 0
        for s in (1,2,3):
            p,_,_ = corre(var, lambda t, I=I: I if 0<=t<500 else 0.0, 500.0, R=67.0, EL=-62.0, semilla=s)
            tot += len(p)
        fi.append(round(tot/3,1))
    print(f"  escalones de 0,5 s en el soma con R 67 MΩ (+100/+200/+350 pA), media de 3: {fi}")
    res = []
    for amp in (5,10,20,30):
        def I_olor(t, amp=amp):
            if t < 0: return 0.0
            return (amp*math.exp(-t/150.0) + 14.5)*(1-math.exp(-t/20.0))/0.2   # mV -> pA con R 200 MΩ
        tot=[0,0,0,0]
        for s in (1,2,3):
            p,_,_ = corre(var, I_olor, 1500.0, semilla=s)
            for q in p:
                tot[0 if q<0.15 else 1 if q<0.45 else 2 if q<1.0 else 3] += 1
        res.append((amp, [round(c/3,1) for c in tot]))
    print("  'olor' (+mV de pico sobre la meseta de +14,5): disparos en 0–0,15 / 0,15–0,45 / 0,45–1 / 1–1,5 s:", res)
