import sys; sys.path.insert(0,'~/jarvis-hud/fly/fusion/ln/equipo/matematicas')
from fase2_bloqueo import *
WANG=(-44.5,5.6); IST=24.0
def prep(p,g,k,cA=0):
    r=pasivo3C(lambda gu: Celula(p,g,k,gu,EK=EK_3C)); gu=r['gu'] if r else None
    c=Celula(p,g,k,gu if gu else 1.0,cA=cA); I,Vs=curva(Celula(p,g,k,gu if gu else 1.0)); Ih=np.interp(-63.8,Vs,I); s0=p.sinf(np.interp(-63.8,Vs,VZ))
    return r,c,Ih,s0
def kmax3C(p,g):
    lo,hi=0.0,200.0
    if pasivo3C(lambda gu: Celula(p,g,hi,gu,EK=EK_3C)): return hi
    for _ in range(14):
        m=(lo+hi)/2
        if pasivo3C(lambda gu: Celula(p,g,m,gu,EK=EK_3C)): lo=m
        else: hi=m
    return lo
def meseta(p,g,k,P=None):
    r,c,Ih,s0=prep(p,g,k,cA=1); hi=[e for e in rama_alta(c,Ih+IST,s0,s0) if e['estable']]
    return (hi[0]['Vs'] if hi else None), Ih, s0, r
def kcrit(p,g):
    for k in [1,2,3,5,7,10,14,20,25,30,35,40,50,60,80,100,130,160,200,300]:
        if meseta(p,g,k)[0] is None: return k
    return '>300'
def scrit(p,g,k=1):
    r,c,Ih,s0=prep(p,g,k,cA=1)
    for sv in np.arange(1.0,-0.001,-0.02):
        if not [e for e in rama_alta(c,Ih+IST,sv,sv) if e['estable']]: return sv
    return 0.0
def gna_igual(p, Iref, k=1):
    # g_Na que pone la rodilla (s congelada en s0) a la misma corriente que la referencia
    gs=2**np.arange(1,9,0.25); vals=[]
    for g in gs:
        r,c,Ih,s0=prep(p,g,k); kn=rodilla(Celula(p,g,k,r['gu']) if r else c,s0,s0)
        vals.append(np.nan if (kn is None or r is None) else kn[0]-Ih)
    vals=np.array(vals); ok=np.isfinite(vals)
    for i in range(len(gs)-1):
        if ok[i] and ok[i+1] and (vals[i]-Iref)*(vals[i+1]-Iref)<=0:
            return gs[i]*(gs[i+1]/gs[i])**((Iref-vals[i])/(vals[i+1]-vals[i]))
    return None
def ventana(p):
    V=np.arange(-70,10,0.05); w=p.m3(V)*p.hinf(V); j=np.argmax(w); return w[j],V[j], p.m3(-20.0)*p.hinf(-20.0)
base=Para(sv=WANG,tauL=1500)
r,c,Ih,s0=prep(base,16,1); kn=rodilla(Celula(base,16,1,r['gu']),s0,s0); Iref=kn[0]-Ih
print('referencia: g16 k1, rodilla a %.2f pA sobre Ih, Vs %.1f'%(Iref,kn[1]))
VAR=[('base −25/4,3 · O\'Dowd',dict()),('k_a 3,5',dict(ka=3.5)),('k_a 5',dict(ka=5.0)),('V½ −30',dict(vm=-30.0)),('V½ −20',dict(vm=-20.0)),('m de Gunay',dict(mGunay=True)),('h Ping',dict(hv=(-48.3,6.1,3.9))),
     ('P 0,041 (wang)',dict(P=0.0412)),('P 0,101 (lin)',dict(P=0.1006))]
for nom,kw in VAR:
    p=Para(sv=WANG,tauL=1500,**kw); W,VW,W20=ventana(p); g=gna_igual(p,Iref)
    if g is None: print(nom,'W %.4f en %.1f; W(−20) %.4f'%(W,VW,W20),'| sin g_Na con la misma rodilla'); continue
    Vm,Ih,s0,r=meseta(p,g,1); kc=kcrit(p,g); km=kmax3C(p,g); sc=scrit(p,g) if Vm is not None else None
    print(nom,'| W %.4f en %.1f; W(−20) %.4f | g_Na %.1f nS/pF | meseta Vs %s | s_crit %s | g_Kdr que la quita %s | g_Kdr máx 3C %.1f'%(W,VW,W20,g,'%.1f'%Vm if Vm is not None else 'no',('%.2f'%sc) if sc is not None else '-',kc,km))
