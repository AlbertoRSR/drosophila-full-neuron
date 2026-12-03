import json, sys, numpy as np, pyabf, os
EQ=sys.argv[1]; d=json.load(open(os.path.join(EQ,'banco/v9_abf.json')))
out={}
for c,v in d['celulas'].items():
    rows={}
    for f in sorted({b['archivo'] for b in v['barridos'] if b['n']>=3}):
        a=pyabf.ABF(os.path.join(EQ,f)); fs=a.sampleRate
        # referencia pasiva: barridos positivos sin disparos de este archivo, normalizados por ΔI
        refs=[]
        for b in v['barridos']:
            if b['archivo']==f and b['dI_pA']>0 and b['n']==0:
                a.setSweep(b['barrido']); y=a.sweepY.astype(float); refs.append((y-b['V_base'])/b['dI_pA'])
        if not refs: continue
        ref=np.mean(refs,0)
        i0=int(round(0.0656*fs))
        for b in v['barridos']:
            if b['archivo']!=f or b['n']<3: continue
            for k,x in enumerate(b['disparos'][:-1]):
                if x['valle'] is None: continue
                # instante del valle
                a.setSweep(b['barrido']); y=a.sweepY
                ip=i0+int(round(x['t_ms']*fs/1000)); nx=i0+int(round(b['disparos'][k+1]['t_ms']*fs/1000))
                iv=ip+int(np.argmin(y[ip:nx]))
                pas=b['V_base']+ref[iv]*b['dI_pA']
                rows.setdefault(k+1,[]).append(x['valle']-pas)
        del a
    out[c]={k:(round(float(np.mean(x)),2),len(x)) for k,x in sorted(rows.items()) if len(x)>=3}
    print(c, out[c])
json.dump(out, open(os.path.join(EQ,'banco/v9_abf_valle_pasivo.json'),'w'))
