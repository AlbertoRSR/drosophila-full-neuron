import sys; sys.path.insert(0,'~/jarvis-hud/fly/fusion/ln/equipo/matematicas')
from fase2_bloqueo import *
# 1) presupuesto de la 3C: corrientes estacionarias de K en la zona entre −45,3 y −23,55 (EK 3C) por nS/pF de Kdr y de Shaker
for V in (-45.3,-23.55,-20,0,10):
    print('V %.2f  n∞⁴ %.4f  a∞⁴·b∞(k11) %.5f  a∞⁴ %.4f  m³h∞(base) %.4f'%(V,ninf(V)**4,ainf(V)**4*binf(V,11),ainf(V)**4,Para().m3(V)*Para().hinf(V)))
dK=lambda f: C['z']*(f(-23.55)*(-23.55-EK_3C)-f(-45.3)*(-45.3-EK_3C))
print('ΔI_K(−45,3→−23,55) por 1 nS/pF en la zona: Kdr %.2f pA, Shaker %.3f pA'%(dK(lambda v: ninf(v)**4), dK(lambda v: ainf(v)**4*binf(v,11))))
# 2) cota cinética: fracción abierta a t ms de un salto desde −50 a Vp (primer orden, sin inactivación para Kdr)
for Vp in (-10,0,10):
    for t in (0.5,1,2):
        n=ninf(Vp)-(ninf(Vp)-ninf(-50))*math.exp(-t/taun(Vp)); a=ainf(Vp)-(ainf(Vp)-ainf(-50))*math.exp(-t/taua(Vp))
        b=binf(-50,11)  # τb ≥ 1,8 ms: casi no cambia en 2 ms
        print('Vp %d t %.1f: Kdr n⁴ %.4f (∞ %.3f, τ %.2f) | Shaker a⁴b %.4f (τa %.2f)'%(Vp,t,n**4,ninf(Vp)**4,taun(Vp),a**4*b,taua(Vp)))
# 3) límite exacto de la 3C y g_Kdr de la Hopf (caso base Wang g16)
p=Para(sv=(-44.5,5.6),tauL=1500)
lo,hi=10,20
for _ in range(14):
    m=(lo+hi)/2
    if pasivo3C(lambda gu: Celula(p,16,m,gu,EK=EK_3C)): lo=m
    else: hi=m
print('g_Kdr máx 3C (base g16) %.2f nS/pF'%lo)
# s_crit y duración de la meseta (τ1 = 67,6 ms con t1500; 161 ms con t3580)
for k in (1,):
    c0=Celula(p,16,k,1.559); I,Vs=curva(c0); Ih=np.interp(-63.8,Vs,I); s0=p.sinf(np.interp(-63.8,Vs,VZ)); c=Celula(p,16,k,1.559,cA=1)
    for sv in np.arange(0.6,0.2,-0.01):
        if not [e for e in rama_alta(c,Ih+24,sv,sv) if e['estable']]: print('s_crit fino %.2f'%sv); break
