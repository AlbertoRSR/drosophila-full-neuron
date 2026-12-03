import sys; sys.path.insert(0,'~/jarvis-hud/fly/fusion/ln/equipo/matematicas')
from fase2_bloqueo import *
S={'Wang':(-44.5,5.6),'TEH1':(-60.2,5.0),'DUM':(-70.0,10.5)}
for s,g,Ist in [('Wang',16,24),('TEH1',22.627,32),('DUM',45.255,32)]:
    p=Para(sv=S[s],tauL=1500)
    for k in [1,3,10,20,40,80,160]:
        r=pasivo3C(lambda gu: Celula(p,g,k,gu,EK=EK_3C))
        gu = r['gu'] if r else 1.5
        c0=Celula(p,g,k,gu); I,Vs=curva(c0); Ih=np.interp(-63.8,Vs,I); s0=p.sinf(np.interp(-63.8,Vs,VZ))
        c=Celula(p,g,k,gu,cA=1); hi=rama_alta(c,Ih+Ist,s0,s0)
        print(s,g,'gKdr',k,'3C:', 'OK gu %.2f Rs %.0f'%(r['gu'],r['Rs']) if r else 'IMPOSIBLE', '| alta:', ' ; '.join('Vs %.1f %s%s'%(e['Vs'],'EST' if e['estable'] else 'inest','/osc' if e['complejo'] else '') for e in hi) or 'ninguna')
