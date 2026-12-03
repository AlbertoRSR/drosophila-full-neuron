import sys, json; sys.path.insert(0,'~/jarvis-hud/fly/fusion/ln/equipo/matematicas')
from fase2_bloqueo import *
S={'Wang':(-44.5,5.6),'TEH1':(-60.2,5.0),'DUM':(-70.0,10.5)}
d=json.load(open(E+'/banco/resultados/f2_malla_hODowd_ka4.3_P0_t1500.json'))
pts={(p['s'],p['gNa'],p['gKdr']):p for p in d['puntos'] if not p.get('imposible')}
for key in [('Wang',16,1),('Wang',11.314,1),('TEH1',22.627,1),('TEH1',32,10),('DUM',45.255,1),('DUM',64,10),('TEH1',128,1)]:
    q=pts[key]; s,g,k=key; p=Para(sv=S[s],tauL=1500)
    I=q['Ih']+q['I']
    for cA in (0,1):
        c=Celula(p,g,k,q['union'],cA=cA)
        # s congelada en su valor antes del escalón (equilibrio a I=Ih)
        eq0=equilibrios(Celula(p,g,k,q['union']),q['Ih'],None,None)
        Vz0=eq0[0]['Vz']; s0=p.sinf(Vz0)
        eq=equilibrios(c,I,s0,s0)
        print(key,'cA',cA,'I=%.1f s0=%.3f'%(I,s0),' | '.join('Vs %.1f Vz %.1f %s%s λ%.3f'%(e['Vs'],e['Vz'],'EST' if e['estable'] else 'inest','(osc)' if e['complejo'] else '',e['lmax']) for e in eq))
    # s crítica: menor s a la que aún existe equilibrio estable alto (cA=1)
    c=Celula(p,g,k,q['union'],cA=1); sc=None
    for sv in np.arange(1.0,0.0,-0.01):
        eq=equilibrios(c,I,sv,sv,Vz=np.arange(-70,10,0.05)); hi=[e for e in eq if e['Vs']>-32 and e['estable']]
        if not hi: sc=sv; break
    print('   s_crit (desaparece el alto estable) ≈',sc, ' Vs umbral medido %.1f pico %.1f'%(q['umbral'],q['pico']))
