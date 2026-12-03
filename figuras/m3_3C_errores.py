# Lector, misión 3 (0.8): errores de R2, R3, R6, R8 de la Fig. 3C desde la traza vectorial (bm3C_traza_vector.npz).
# Media y error de la media con N efectivo (autocorrelación hasta su primer cero) y con bloques. Uso: python3 -I m3_3C_errores.py
import numpy as np, json
F='~/jarvis-hud/fly/fusion/ln/equipo/figuras/'
z=np.load(F+'bm3C_traza_vector.npz'); t=z['t']; V=z['V_mit']
j=json.load(open(F+'bm3C.json')); sp=np.array([d['t_s'] for d in j['disparos']]); h=np.array([d['altura_mV'] for d in j['disparos']])
tg=np.arange(-2.0,7.99,0.001); Vg=np.interp(tg,t,V)
def neff_sem(m):
    x=Vg[m]-Vg[m].mean(); n=len(x); sd=x.std()
    ac=[1.0]
    for k in range(1,n//2):
        r=np.dot(x[:-k],x[k:])/np.dot(x,x)
        if r<=0: break
        ac.append(r)
    tau=1+2*sum(ac[1:]); ne=n/tau
    return dict(media=round(Vg[m].mean(),3),sd=round(sd,3),tau_int_ms=round(tau,1),Neff=round(ne,1),sem=round(sd/np.sqrt(ne),3))
r={}
r['D1']=neff_sem((tg>=-1.8)&(tg<=-0.04))
mask=(tg>=0.3)&(tg<=5.5)
for s in sp: mask&=np.abs(tg-s)>0.06
r['D3']=neff_sem(mask)
# bloques de 0,5 s como segundo método
def bloques(m,L=0.5):
    tt=tg[m]; vv=Vg[m]; b=[]
    a=tt.min()
    while a+L<=tt.max()+1e-9:
        k=(tt>=a)&(tt<a+L)
        if k.sum()>0.6*L*1000: b.append(vv[k].mean())
        a+=L
    b=np.array(b); return dict(n=len(b),sem=round(b.std(ddof=1)/np.sqrt(len(b)),3))
r['D1_bloques']=bloques((tg>=-1.8)&(tg<=-0.04),0.25); r['D3_bloques']=bloques(mask,0.5)
r['max_0_0.14s']=round(float(z['V_sup'][(t>0.0)&(t<0.14)].max()),2)
r['alturas']=dict(media=round(h.mean(),2),sd=round(h.std(ddof=1),2),sem=round(h.std(ddof=1)/np.sqrt(len(h)),2),mediana=float(np.median(h)))
r['disparos_6s']=sp.tolist(); r['disparos_3s']=(sp/2).round(4).tolist()
r['tras_mitad']=dict(seis_s=int((sp>3.0).sum()),tras_2s=int((sp>2.0).sum()))
r['isi_6s']=np.diff(sp).round(3).tolist(); r['cv_isi']=round(np.diff(sp).std(ddof=1)/np.diff(sp).mean(),2)
print(json.dumps(r,indent=1,ensure_ascii=False)); json.dump(r,open(F+'m3-3C-errores.json','w'),indent=1,ensure_ascii=False)
