# Lector, misión 3 (0.8): cuánto rebaja la pluma (elipse 28,7 ms x 0,36 mV, en ms de figura) la sd del ruido de la 3C (D13, D6).
# Ruido de Ornstein-Uhlenbeck de tau dado -> tinta -> línea media; se compara la autocorrelación con la medida. Semilla 1. ~1 min.
import numpy as np, json
rng=np.random.default_rng(1)
a,b=28.7,0.36           # semiejes de la pluma en ms de figura y mV
offs=np.arange(-28,29); el=b*np.sqrt(np.clip(1-(offs/a)**2,0,1))
def ou(tau,n):
    x=np.empty(n); x[0]=0; r=np.exp(-1/tau); s=np.sqrt(1-r*r); e=rng.standard_normal(n)
    for i in range(1,n): x[i]=r*x[i-1]+s*e[i]
    return x
def tinta(V):
    n=len(V); top=np.full(n-60,-1e9); bot=np.full(n-60,1e9)
    for o,e in zip(offs,el):
        seg=V[30+o:30+o+n-60]; top=np.maximum(top,seg+e); bot=np.minimum(bot,seg-e)
    return (top+bot)/2
def ac(x,lags): x=x-x.mean(); return [float(np.dot(x[:-k],x[k:])/np.dot(x,x)) for k in lags]
lags=[19,38,57,95]
dat={'D13':([0.92,0.79,0.63,0.41],1.24),'D6':([0.93,0.77,0.57,0.23],1.71)}
res=[]
for tau in [3,6,10,15,20,30,40,50,60,80,100,130]:
    V=ou(tau,120000); m=tinta(V); f=m.std(); A=ac(m,lags)
    row=dict(tau_fig_ms=tau,f_sd=round(f,3),ac=[round(v,2) for v in A])
    for k,(ad,sd) in dat.items():
        row['err_'+k]=round(float(np.sqrt(np.mean((np.array(A)-ad)**2))),3); row['sd_real_'+k]=round(sd/f,2)
    res.append(row); print(row)
json.dump(res,open('~/jarvis-hud/fly/fusion/ln/equipo/figuras/m3-3C-pluma-ruido.json','w'),indent=1)
