# Ajuste de la forma τ_h(V) del sodio rápido a J5 (Wang 2013 Fig. 5B/5D, DmNav9-1; datos/3b/ajuste/J5_canales.json). Cuenta ligera.
# A −50 mV hay dos medidas (recuperación 5,46 ms; entrada 11,5 ms): se usa su media geométrica. A 0 mV no hay dato: 0,5 ms ⚪ (supuesto).
import math, json, os
import numpy as np
from scipy.optimize import least_squares
P=[(-100,.96),(-90,1.11),(-80,1.4),(-70,2.18),(-60,3.3),(-50,math.sqrt(5.46*11.5)),(-45,7.75),(-40,6.52),(0,0.5)]
V=np.array([p[0] for p in P]);T=np.array([p[1] for p in P])
def tau(x,V):
    a1,k1,b1,k2,Vp=x
    return 1/(a1*np.exp(-(V-Vp)/k1)+b1*np.exp((V-Vp)/k2))
r=least_squares(lambda x: np.log(tau(x,V))-np.log(T), [0.1,15,0.1,10,-50], bounds=([1e-4,1,1e-4,1,-80],[10,60,10,60,-20]))
print('a1,k1,b1,k2,Vp =',[round(float(x),4) for x in r.x])
for v,t in P: print(v, round(t,2), round(float(tau(r.x,np.array([v]))[0]),2))
for v in (-120,-30,-20,20): print('extrapolado',v, round(float(tau(r.x,np.array([v]))[0]),3))
