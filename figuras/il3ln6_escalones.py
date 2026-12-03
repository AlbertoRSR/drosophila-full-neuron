#!/usr/bin/env python3
"""il3LN6 de Salman 2026: disparos espontáneos en los archivos de escalones («STEPS Stims»), fuera del escalón
(0–65 ms y 566–1000 ms de cada barrido) y en el barrido entero de ΔI = 0. Detector P2-11 (figuras/salman_abf_leer.py).
Uso: python3 -I figuras/il3ln6_escalones.py <equipo> → banco/salman_il3ln6_escalones.json. Un .abf cada vez."""
import glob, importlib.util, json, os, sys
import numpy as np, pyabf
EQ = os.path.abspath(sys.argv[1]); _a = sys.argv; sys.argv = [_a[0], EQ]
spec = importlib.util.spec_from_file_location('L', os.path.join(EQ, 'figuras/salman_abf_leer.py')); L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L); sys.argv = _a
D = os.path.join(EQ, 'descargas/salman-il3ln6/extraido')
out = {}
for cel in sorted(os.listdir(D)):
    t_fuera = n_fuera = t0 = n0 = 0.0; vb = []; arch = 0; dis_esc = {}
    for f in sorted(glob.glob(os.path.join(D, cel, '*.abf'))):
        h = pyabf.ABF(f, loadData=False)
        if h.protocol != 'STEPS Stims' or h.sweepCount < 2:
            continue
        a = pyabf.ABF(f); fs = a.sampleRate; arch += 1
        for s in range(a.sweepCount):
            a.setSweep(s); v = a.sweepY.astype(float); c = a.sweepC
            cam = np.flatnonzero(np.diff(c) != 0) + 1
            i0, i1 = (int(cam[0]), int(cam[1])) if len(cam) >= 2 else (int(0.0656 * fs), int(0.5656 * fs))
            dI = float(c[i0] - c[0]) if len(cam) >= 2 else 0.0
            vb.append(float(v[int(0.005 * fs):int(0.065 * fs)].mean()))
            sp = L.disparos_forma(v, fs, 1, len(v) - 1)
            tt = [x['ipico'] / fs for x in sp]
            if dI == 0:
                n0 += len(tt); t0 += len(v) / fs
            fuera = [t for t in tt if t < i0 / fs or t > i1 / fs + 0.03]
            n_fuera += len(fuera); t_fuera += (i0 / fs) + (len(v) - i1) / fs - 0.03
            dentro = [t for t in tt if i0 / fs + 0.005 <= t <= i1 / fs]
            dis_esc.setdefault(dI, []).append(len(dentro))
        del a
    out[cel] = {'archivos_escalones': arch, 'V_base_mV_mediana': round(float(np.median(vb)), 2) if vb else None,
                'fuera_escalon': {'s': round(t_fuera, 1), 'disparos': int(n_fuera), 'Hz': round(n_fuera / t_fuera, 3) if t_fuera else None},
                'barridos_dI0': {'s': round(t0, 1), 'disparos': int(n0), 'Hz': round(n0 / t0, 3) if t0 else None},
                'FI_media': {str(int(k)): round(float(np.mean(v)), 2) for k, v in sorted(dis_esc.items())}}
    print(cel, out[cel], flush=True)
json.dump(out, open(os.path.join(EQ, 'banco/salman_il3ln6_escalones.json'), 'w'), ensure_ascii=False, indent=1)
