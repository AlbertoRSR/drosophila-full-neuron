# Lector — Salman 2026, Full (VT043679): COMPROBACIÓN INDEPENDIENTE de lo activo.
# Detector propio, distinto del del investigador (figuras/salman_abf_leer.py):
#   - candidato = máximo local de V que sube ≥ 10 mV sobre el mínimo de los 10 ms anteriores
#     Y baja ≥ 5 mV en los 10 ms siguientes (así la carga pasiva, que no baja, no cuenta);
#   - umbral por tres criterios: dV/dt ≥ 10 V/s (P2-4), ≥ 20 V/s y máximo de d²V/dt² (Sekerli 2004)
#     en los 6 ms antes del pico; la dispersión entre criterios es el error del umbral;
#   - pico: muestra máxima y parábola por 3 puntos (a 5 kHz el pico real se pierde: cota del error).
# Corriente: comando del protocolo (sweepC), no medida.
# Uso: ~/jarvis-hud/fly/atlas/venv/bin/python3 -I salman_activo.py   (los .abf de uno en uno)
import json, sys, numpy as np, pyabf

EQ = '~/jarvis-hud/fly/fusion/ln/equipo/'
INV = json.load(open(EQ + 'banco/salman_7full.json'))

def escalon(c):
    d = np.flatnonzero(np.diff(c) != 0)
    if len(d) < 2: return None
    return d[0] + 1, d[-1] + 1            # índices de inicio y fin

def disparos(t, v, fs):
    dv = np.gradient(v) * fs / 1000.0     # V/s (mV/ms)
    d2 = np.gradient(dv) * fs / 1000.0
    w = int(0.010 * fs); out = []
    for i in range(w, len(v) - w):
        if v[i] <= v[i - 1] or v[i] < v[i + 1] or v[i] != v[i - int(0.002 * fs):i + int(0.002 * fs) + 1].max(): continue
        if out and t[i] - out[-1]['t'] < 0.003: continue
        if v[i] - v[i - w:i].min() < 10 or v[i] - v[i:i + w].min() < 5: continue
        # umbrales: retroceder desde el pico mientras dV/dt supere el criterio
        thr = {}
        j0 = i - int(0.006 * fs); km = j0 + int(np.argmax(dv[j0:i + 1]))      # máximo de dV/dt antes del pico
        for crit in (10.0, 20.0):
            if dv[km] < crit: thr[crit] = None; continue                       # este disparo no llega al criterio
            k = km
            while k > j0 and dv[k - 1] >= crit: k -= 1
            thr[crit] = (float(v[k]), float(t[k]))
        kk = j0 + int(np.argmax(d2[j0:km + 1])); thr['d2'] = (float(v[kk]), float(t[kk]))
        a, b, c = v[i - 1], v[i], v[i + 1]; den = a - 2 * b + c
        pico_par = float(b - (a - c) ** 2 / (8 * den)) if den < 0 else float(b)
        out.append(dict(t=float(t[i]), pico=float(v[i]), pico_parabola=pico_par, dvdt_max=float(dv[i - int(0.006 * fs):i + 1].max()),
                        umbral10=thr[10.0], umbral20=thr[20.0], umbral_d2=thr['d2']))
    return out

def celula(ruta):
    abf = pyabf.ABF(EQ + ruta); fs = abf.dataRate; R = []
    for s in abf.sweepList:
        abf.setSweep(s); t, v, c = abf.sweepX, abf.sweepY.astype(float), abf.sweepC.astype(float)
        e = escalon(c)
        if e is None: continue
        i0, i1 = e; base = float(v[int(0.005 * fs):i0].mean()); hold = float(c[0]); I = float(c[i0 + 1])
        sp = disparos(t, v, fs)
        den = [p for p in sp if t[i0] <= p['t'] <= t[i1]]
        for p in sp:
            p['altura_umbral10'] = p['pico'] - p['umbral10'][0] if p['umbral10'] else None
            p['altura_base'] = p['pico'] - base
        isi = np.diff([p['t'] for p in den])
        mitad = (t[i0] + t[i1]) / 2
        R.append(dict(barrido=s, I_hold_pA=hold, I_abs_pA=I, dI_pA=I - hold, ini_s=float(t[i0]), fin_s=float(t[i1]),
                      V_base=base, n=len(den), n_fuera=len(sp) - len(den),
                      latencia_s=(den[0]['t'] - t[i0]) if den else None,
                      isi_ult_prim=float(isi[-1] / isi[0]) if len(isi) >= 2 else None,
                      mitades=[int(sum(p['t'] < mitad for p in den)), int(sum(p['t'] >= mitad for p in den))],
                      disparos=den))
    return dict(archivo=ruta, fs=fs, protocolo=abf.protocol, barridos=R)

if __name__ == '__main__' and len(sys.argv) == 1:
    salida = {}
    for c in INV['celulas']:
        ruta = c.get('hoja_archivo') or (c.get('principal') or {}).get('archivo')
        if not ruta: continue
        salida[c['id']] = dict(conjunto=c['conjunto'], **celula(ruta))
        print(c['id'], ruta, [(b['dI_pA'], b['n']) for b in salida[c['id']]['barridos']], file=sys.stderr)
    json.dump(salida, open(EQ + 'banco/salman_activo_lector.json', 'w'), indent=1, ensure_ascii=False, default=float)

# ---------- resumen entre células (python3 salman_activo.py resumen) ----------
def resumen():
    L = json.load(open(EQ + 'banco/salman_activo_lector.json'))
    def est(xs):
        xs = [x for x in xs if x is not None]
        if not xs: return dict(n=0)
        a = np.array(xs, float)
        return dict(n=len(a), media=round(float(a.mean()), 2), de=round(float(a.std(ddof=1)), 2) if len(a) > 1 else None,
                    min=round(float(a.min()), 2), max=round(float(a.max()), 2))
    por = {}
    for cid, c in L.items():
        abf = pyabf.ABF(EQ + c['archivo'], loadData=False)
        filtro = abf._adcSection.fTelegraphFilter[0] if hasattr(abf, '_adcSection') else None
        bs = c['barridos']; con = [b for b in bs if b['n'] > 0]
        prim = con[0] if con else None; mx = max(bs, key=lambda b: b['n'])
        dis = [p for b in con for p in b['disparos']]
        u_spread = [max(x for x in (p['umbral10'] and p['umbral10'][0], p['umbral_d2'][0], p['umbral20'] and p['umbral20'][0]) if x is not None)
                    - min(x for x in (p['umbral10'] and p['umbral10'][0], p['umbral_d2'][0], p['umbral20'] and p['umbral20'][0]) if x is not None) for p in dis]
        por[cid] = dict(archivo=c['archivo'], filtro_Hz=filtro, dI_max=max(b['dI_pA'] for b in bs),
                        FI={str(int(b['dI_pA'])): b['n'] for b in bs},
                        FI_solo_dvdt10={str(int(b['dI_pA'])): sum(1 for p in b['disparos'] if p['umbral10']) for b in bs},
                        reobase_pA=prim['dI_pA'] if prim else None,
                        n_max=mx['n'], dI_n_max=mx['dI_pA'],
                        latencia_reobase_s=prim['latencia_s'] if prim else None,
                        latencia_nmax_s=mx['latencia_s'] if mx['n'] else None,
                        umbral_d2_primer_mV=con[0]['disparos'][0]['umbral_d2'][0] if con else None,
                        umbral_d2_mV=float(np.mean([p['umbral_d2'][0] for p in dis])) if dis else None,
                        umbral10_mV=float(np.mean([p['umbral10'][0] for p in dis if p['umbral10']])) if any(p['umbral10'] for p in dis) else None,
                        error_umbral_entre_criterios_mV=float(np.median(u_spread)) if dis else None,
                        altura_pico_umbral_d2_mV=float(np.mean([p['pico'] - p['umbral_d2'][0] for p in dis])) if dis else None,
                        altura_pico_base_mV=float(np.mean([p['altura_base'] for p in dis])) if dis else None,
                        pico_mV=float(np.mean([p['pico'] for p in dis])) if dis else None,
                        correccion_parabola_mV=float(np.max([p['pico_parabola'] - p['pico'] for p in dis])) if dis else None,
                        dvdt_max_Vs=float(np.mean([p['dvdt_max'] for p in dis])) if dis else None,
                        isi_ult_prim_nmax=mx['isi_ult_prim'], mitades_nmax=mx['mitades'] if mx['n'] else None,
                        V_base_mV=float(np.mean([b['V_base'] for b in bs])))
    claves = ['reobase_pA', 'n_max', 'latencia_reobase_s', 'latencia_nmax_s', 'umbral_d2_primer_mV', 'umbral_d2_mV', 'umbral10_mV',
              'error_umbral_entre_criterios_mV', 'altura_pico_umbral_d2_mV', 'altura_pico_base_mV', 'pico_mV', 'dvdt_max_Vs', 'isi_ult_prim_nmax', 'V_base_mV']
    entre = {k: est([p[k] for p in por.values()]) for k in claves}
    R = dict(que='Comprobación independiente del lector (detector por prominencia; umbral por 3 criterios). Solo el archivo «hoja» de cada célula.',
             por_celula=por, entre_celulas=entre)
    json.dump(R, open(EQ + 'banco/salman_activo_lector_resumen.json', 'w'), indent=1, ensure_ascii=False, default=float)
    print(json.dumps(R, indent=1, ensure_ascii=False, default=float))

if __name__ == '__main__' and len(sys.argv) > 1 and sys.argv[1] == 'resumen':
    resumen()
