# ingenieria/m3_f2_rejilla_tabla.py — LECTURA de la rejilla de F2-(ii) (ingeniero, 28/11/2026; informes/m3-f2-sodio.md §5–7). Solo LEE resultados (PARTE=F2-ii,
# TIPO=elegir, corrida ≥ DESDE) y junta, por punto (V½, g_Na):
#   red: A1, A2-r, A2-m, A2-g con bloqueA_m3 (lo calcula node con banco/f3/puntuacion_red.js) y el pico de cada Full en cada semilla;
#   Salman sin ruido: R6 = altura pico − umbral del PRIMER disparo y mediana del tren (campos del técnico), z con tolerancias.json R6_salman,
#     y la F–I y la altura con el código oficial (banco/f3/puntuacion_salman.py);
#   B-fiel (manera b, 100 pA): R1 (disparos antes del escalón), R2 (llega_al_objetivo, V del soma al final de la espera), R6 (pico − base, primer disparo),
#     disparos en el escalón. No juzga la elección: eso va tras la revisión (M3-07).
# Uso: nice -n 19 timeout 900 ~/jarvis-hud/fly/atlas/venv/bin/python3 -I ingenieria/m3_f2_rejilla_tabla.py ~/jarvis-hud/fly/fusion/ln/equipo [DESDE]
import glob, json, os, re, subprocess, sys, statistics as st
EQ = os.path.abspath(sys.argv[1]); DESDE = sys.argv[2] if len(sys.argv) > 2 else '20261128-2025'
RES = os.path.join(EQ, 'banco', 'resultados'); PY = os.path.expanduser('~/jarvis-hud/fly/atlas/venv/bin/python3'); NODE = '~/.local/opt/node/bin/node'
TOL = json.load(open(os.path.join(EQ, 'banco', 'm3', 'tolerancias.json')))
R6S = TOL['R6_salman']
import os as _os
IV = _os.environ.get('IV') == '1'
PUNTOS = [('k', c) for c in ('g45_k16', 'g45_k32', 'g60_k32', 'g60_k48')] if IV else [(d, g) for d in ('m5', '0', 'p5') for g in (30, 60, 120)]
VH = {'m5': -49.5, '0': -44.5, 'p5': -39.5, 'k': -44.5}
cand = lambda d, g: f'f2k_{g}' if d == 'k' else ('f2_zona49' if (d, g) == ('m5', 60) else f'f2r_{d}_g{g}')
corr = lambda f: (re.search(r'(\d{8}-\d{6}-[0-9a-f]{6})\.json$', f) or [None, ''])[1]
out = {}
for d, g in PUNTOS:
    c = cand(d, g); P = {'V12': VH[d], 'gNa': g, 'candidato': c}
    # --- red (incluye la semilla 1 del quitar y poner para f2_zona49)
    redf = sorted(f for f in glob.glob(os.path.join(RES, f'integrar_{c}_o1000_s*_elegir*.json')) if corr(f) >= '20261128-2000')
    if redf:
        js = "const PR=require('%s');const L=%s.map(f=>{const j=require(f);return {semilla:j.semilla,j}});const A=PR.bloqueA_m3(PR.prepararA_m3(L));" \
             "const c=x=>x?{estado:x.estado,z:x.z,valor:x.valor}:null;console.log(JSON.stringify({A1:c(A.A1),A2r:c(A.A2r),A2m:c(A.A2m),A2g:c(A.A2g)," \
             "picos:L.map(x=>({s:x.semilla,full:x.j.full.filter(u=>u.con_candidato).map(u=>[u.idx,u.reposo_Hz,u.olor_pico_Hz])}))}))" % (
                 os.path.join(EQ, 'banco', 'f3', 'puntuacion_red.js'), json.dumps(redf))
        P['red'] = json.loads(subprocess.run([NODE, '-e', js], capture_output=True, text=True, timeout=300).stdout)
    # --- Salman sin ruido, −60
    sf = sorted(f for f in glob.glob(os.path.join(RES, f'salman_v6_{c}_h-60_elegir*.json')) if corr(f) >= '20261128-2000')
    if sf:
        S = json.load(open(sf[-1])); pri, med, fi = None, None, {}
        for b in S['barridos']:
            hu = [x for x in (b.get('altura_umbral_mV') or []) if x is not None]; fi[b['dI_pA']] = len(b.get('disparos_ms') or [])
            if hu and pri is None: pri = (b['dI_pA'], hu[0]); med = st.median(hu)
        _m = R6S.get('mediana', R6S); _p = R6S.get('primer_disparo_informa', R6S)
        z = (lambda x: round((x - _p['real']) / _p['sigma_dato'], 2))   # primer disparo: informa
        zm = (lambda x: round(min(0.0, (x - _m['real']) / _m['sigma_dato']), 2))   # mediana: decide, solo por abajo (M3-09)
        P['salman'] = {'archivo': os.path.basename(sf[-1]), 'primer_barrido_con_disparos_pA': pri[0] if pri else None,
                       'R6_primero_mV': round(pri[1], 1) if pri else None, 'z_R6_primero': z(pri[1]) if pri else None,
                       'R6_mediana_tren_mV': round(med, 1) if med else None, 'z_R6_mediana_abajo': zm(med) if med else None, 'FI_disparos': fi}
        import tempfile
        tmp = tempfile.NamedTemporaryFile(suffix='.json', delete=False).name
        o = subprocess.run([PY, '-I', os.path.join(EQ, 'banco', 'f3', 'puntuacion_salman.py'), sf[-1], '--json', tmp], capture_output=True, text=True, timeout=600)
        try:
            J = json.load(open(tmp)); fil = J.get('filas', J); os.unlink(tmp)
            P['salman']['FI_oficial'] = {k: fil[k].get('estado') for k in ('FI', 'altura_umbral_mV', 'umbral_mV', 'adaptacion') if k in fil}
        except Exception as e:
            P['salman']['FI_oficial'] = 'no leído: ' + str(e)[:80]
    # --- B-fiel
    bf = sorted(f for f in glob.glob(os.path.join(RES, f'f2c_bfiel_{c}_corriente_i100_dur3_elegir*.json')) if corr(f) >= '20261128-2000')
    bfa = sorted(f for f in glob.glob(os.path.join(RES, f'f2c_bfiel_{c}_sello_i100_dur3_elegir*.json')) if corr(f) >= '20261128-2000')
    if bf:
        B = json.load(open(bf[-1])); sr = B.get('sin_ruido', {})
        P['bfiel'] = {'archivo': os.path.basename(bf[-1]), 'llega_al_objetivo': B.get('llega_al_objetivo', sr.get('llega_al_objetivo')),
                      'sin_ruido': {'v_soma_fin_espera': sr.get('v_soma_fin_espera'), 'disp_rampa': len(sr.get('disparos_rampa') or []), 'disp_espera': len(sr.get('disparos_espera') or []), 'disp_escalon': len(sr.get('disparos_escalon') or [])},
                      'semillas': [{'s': x['semilla'], 'disp_antes_R1': x.get('D2_disp_antes'), 'disp_espera': len(x.get('disparos_espera') or []), 'v_fin_espera': x.get('v_soma_fin_espera'),
                                    'disp_escalon': x.get('D10_total'), 'R6_primero_base': (x.get('alturas_fino') or [None])[0], 'R6_media': x.get('D14_altura_soma')} for x in B.get('semillas', [])]}
    if bfa:
        B = json.load(open(bfa[-1])); sr = B.get('sin_ruido', {})
        P['bfiel_sello'] = {'archivo': os.path.basename(bfa[-1]), 'llega_al_objetivo': B.get('llega_al_objetivo'), 'sin_ruido_espera': len(sr.get('disparos_espera') or []),
                            'semillas': [{'s': x['semilla'], 'R1': x.get('D2_disp_antes'), 'espera': len(x.get('disparos_espera') or []), 'escalon': x.get('D10_total'), 'R6_media': x.get('D14_altura_soma')} for x in B.get('semillas', [])]}
    if 'salman' in P:
        S = json.load(open(os.path.join(RES, P['salman']['archivo']))); P['salman']['R_MOhm'] = (S.get('pasivo') or {}).get('R_medida_MOhm')
    out[f'{VH[d]}/{g}'] = P
    print(f'{VH[d]}/{g}', json.dumps(P, ensure_ascii=False)[:1500], flush=True)
json.dump(out, open(os.path.join(EQ, 'ingenieria', 'm3_f2_iv_tabla.json' if IV else 'm3_f2_rejilla_tabla.json'), 'w'), ensure_ascii=False, indent=1)
