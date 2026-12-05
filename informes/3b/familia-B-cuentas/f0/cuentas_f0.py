#!/usr/bin/env python3
"""Cuentas ligeras del plan B (Fase 0.7; modelador B, 04/12/2026; v2 tras la revisión: entradas regeneradas, sensibilidad J5 de M3B-06, P1, J3-S/J4 del examen). SIN simular: 0 corridas×semilla.
Solo datos de AJUSTE (datos/3b/ajuste/): J1 (pasivo de Salman), J2 (pasivo de la 3C), J5 (curvas del sodio).
No usa J3/J4 (se van a regenerar, aviso del director M3B-04) ni nada de datos/3b/comprobacion/.
1) Dos compartimentos pasivos (soma + árbol) con membrana uniforme (Gs/Cs = Gd/Cd = 1/tau_m):
   tau_lenta = tau_m ; fracción rápida w ; tau_rápida = tau1  ->  rho = Cs/Cd = (tau1/tau2)(1-w)/w ;
   gamma = Gc/Gd = (tau2/tau1 - 1)·rho/(1+rho) ; transferencias estacionarias soma->árbol = gamma/(1+gamma),
   árbol->soma = gamma/(gamma+rho).
2) La 3C: fracción del salto rápido y tau lenta (ajuste exponencial de la subida tras el salto).
3) Curva de umbral por disponibilidad del sodio (Platkiewicz y Brette 2010): theta_inf(V) = VT - ka·ln(h_inf(V)·s_inf(V));
   D(V) = theta_inf(V) - V salvo la constante VT; se busca si es monótona o tiene mínimo (banda de disparo + bloqueo).
Uso: nice -n 10 ~/jarvis-hud/fly/atlas/venv/bin/python informes/3b/familia-B-cuentas/f0/cuentas_f0.py   (escribe informes/3b/familia-B-cuentas/f0/salida/cuentas_f0.json)"""
import json, hashlib, os, sys, platform, datetime
import numpy as np
from scipy.optimize import curve_fit
AQUI = os.path.dirname(os.path.abspath(__file__)); EQ = os.path.abspath(os.path.join(AQUI, '..', '..', '..', '..'))
AJ = os.path.join(EQ, 'datos', '3b', 'ajuste')
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()[:16]
fS, f3, f5 = [os.path.join(AJ, n) for n in ('salman_ajuste.json', 'bm3C_pasivo.json', 'J5_canales.json')]
S, B, J5 = json.load(open(fS)), json.load(open(f3)), json.load(open(f5))
out = {'guion': 'informes/3b/familia-B-cuentas/f0/cuentas_f0.py', 'sha_guion': sha(__file__), 'entradas': {os.path.relpath(f, EQ): sha(f) for f in (fS, f3, f5)},
       'maquina': platform.node(), 'python': platform.python_version(), 'fecha': datetime.datetime.now().isoformat(timespec='seconds'),
       'corridas_x_semilla': 0}

def dos_comp(t1, t2, w):
    rho = (t1 / t2) * (1 - w) / w; gam = (t2 / t1 - 1) * rho / (1 + rho)
    return dict(rho_Cs_Cd=rho, gamma_Gc_Gd=gam, trans_soma_arbol=gam / (1 + gam), trans_arbol_soma=gam / (gam + rho))

# 1) Salman, célula a célula (J1)
cel = {}
for k, v in S['J1_J3_por_celula'].items():
    t1, t2, w = v['tau1_carga_ms'], v['tau2_carga_ms'], min(v['peso_tau1_carga'], 0.999)
    d = dos_comp(t1, t2, w); d.update(tau1_ms=t1, tau2_ms=t2, w=v['peso_tau1_carga'], R_MOhm_escala_DAC=v['R_neg_pendiente_MOhm'])
    cel[k] = {kk: (round(x, 4) if isinstance(x, float) else x) for kk, x in d.items()}
out['salman_dos_compartimentos'] = cel
def resumen(key):
    a = np.array([c[key] for c in cel.values()]); return dict(mediana=round(float(np.median(a)), 4), p25=round(float(np.percentile(a, 25)), 4), p75=round(float(np.percentile(a, 75)), 4), min=round(float(a.min()), 4), max=round(float(a.max()), 4))
out['salman_resumen'] = {k: resumen(k) for k in ('w', 'rho_Cs_Cd', 'gamma_Gc_Gd', 'trans_soma_arbol', 'trans_arbol_soma')}

# 2) La 3C (J2)
fl = B['flanco_inicio']; rs = B['resumen_sin_disparos']['mascara_60ms']
V0, Vsalto = fl['V_antes_-0.2_-0.02s_mV'], fl['V_tras_vertical_0.03_0.06s_mV']
fina = np.array([[r[0], r[1]] for r in B['serie_fina_inicio_escalon']['datos']])
s50 = np.array(B['serie_50ms_sin_disparos']['datos'])
t = np.concatenate([fina[fina[:, 0] >= 0.03, 0], s50[(s50[:, 0] > 0.15) & (s50[:, 0] <= 0.7), 0]])
v = np.concatenate([fina[fina[:, 0] >= 0.03, 1], s50[(s50[:, 0] > 0.15) & (s50[:, 0] <= 0.7), 1]])
f = lambda t, Vp, A, tau: Vp - A * np.exp(-(t - 0.03) / tau)
p, cov = curve_fit(f, t, v, p0=[-23.5, 5, 0.05], maxfev=20000)
Vp_fit, A_fit, tau_fit = p; err = np.sqrt(np.diag(cov))
Vmes = rs['V_meseta_primera_mitad_mV']
w3 = (Vsalto - V0) / (Vmes - V0)
out['3C'] = dict(V0_mV=V0, V_tras_salto_mV=Vsalto, V_meseta_1a_mitad_mV=Vmes, V_meseta_2a_mitad_mV=rs['V_meseta_segunda_mitad_mV'],
                 w_fraccion_rapida=round(w3, 3), tau1_cota_superior_ms=13.0,
                 ajuste_lento=dict(Vp_mV=round(Vp_fit, 2), A_mV=round(A_fit, 2), tau_ms=round(1000 * tau_fit, 1), tau_EE_ms=round(1000 * err[2], 1),
                                   nota='desde t = 0,03 s (tras el salto); serie fina hasta 0,15 s y serie de 50 ms hasta 0,7 s'),
                 dos_comp_con_tau1_13ms=dos_comp(13.0, 1000 * tau_fit, w3), dos_comp_con_tau1_2ms=dos_comp(2.0, 1000 * tau_fit, w3),
                 V_arbol_estimado_meseta_mV_si_tau1_2ms=round(V0 + dos_comp(2.0, 1000 * tau_fit, w3)['trans_soma_arbol'] * (Vmes - V0), 1),
                 ruido_DE_mV=B['ruido_DE_mV'], V_tras_escalon_0p5_2s_mV=rs['V_tras_escalon_0.5_2s_mV'], V_antes_mV=rs['V_antes_toda_ventana_mV'])

# 3) Curva de umbral por disponibilidad de sodio (J5), v2 (04/12, tras la revisión del plan y la firma del biólogo).
#    theta_inf(V) = VT - dT·ln(A(V)),  A = p + (1-p)·h_inf·s_inf  (p = fracción persistente, Wang 2013 Fig. 2A/3B: 10 %, margen 0-14 %).
#    D(V) = theta_inf(V) - V (salvo VT). Condición de AJUSTE usada (J3-3C): theta_inf(-17) >= -17, es decir, sin disparo en equilibrio
#    con el soma en -17 mV. Condición de la CUENTA (no es ajuste ni comprobación): el reposo J2-V0 = -45,3 mV es un punto fijo estable,
#    es decir, theta_inf(V) > V en un entorno de -45,3 mV. No se usa R1, R4 ni A1.
V = np.arange(-80, 10.01, 0.1)
def boltz(V, Vh, k): return 1 / (1 + np.exp((V - Vh) / k))
W = J5['Wang2013_Para']['tabla']; OD = J5['ODowd1988_inactivacion_rapida']['inactivacion_estado_estacionario_silvestre']
V0, VJ3 = -45.3, -17.0
def caso(Vhh, kh, Vhs, ks, dT, p):
    A = p + (1 - p) * boltz(V, Vhh, kh) * (boltz(V, Vhs, ks) if Vhs is not None else 1)
    th = -dT * np.log(A)
    VTmin = VJ3 - np.interp(VJ3, V, th)               # VT mínimo con theta(-17) >= -17
    thr = VTmin + th
    banda = (thr < V)
    reposo_ok = bool(np.interp(V0, V, thr) > V0 + 1.0)  # reposo con 1 mV de margen (DE del ruido, J2)
    b = V[banda]
    return dict(VT_min=round(float(VTmin), 1), theta_reposo=round(float(np.interp(V0, V, thr)), 1),
                distancia_umbral_reposo_mV=round(float(np.interp(V0, V, thr) - V0), 1),
                reposo_punto_fijo_estable=reposo_ok, clase3_sin_banda_tonica=bool(not banda.any()),
                banda_tonica_mV=None if not banda.any() else [round(float(b.min()), 1), round(float(b.max()), 1)],
                subida_max_theta_mV=round(float(-dT * np.log(p)) if p > 0 else None, 1) if p > 0 else 'sin tope')
res = {}
for nombre, f in W.items():
    for lenta in (False, True):
        for p in (0.0, 0.10, 0.14):
            for dT in (3.0, f['activacion']['k_mV'], 7.5):
                Vhs, ks = (f['inactivacion_lenta']['V12_mV'], f['inactivacion_lenta']['k_mV']) if lenta else (None, None)
                res[f"{nombre} | {'rap+lenta' if lenta else 'rap'} | p={p} | dT={dT}"] = caso(f['inactivacion_rapida']['V12_mV'], f['inactivacion_rapida']['k_mV'], Vhs, ks, dT, p)
for lenta in (False, True):
    for p in (0.0, 0.10, 0.14):
        for dT in (3.0, 5.5, 7.5):
            Vhs, ks = (W['DmNav9-1']['inactivacion_lenta']['V12_mV'], W['DmNav9-1']['inactivacion_lenta']['k_mV']) if lenta else (None, None)
            res[f"ODowd rapida{' + lenta 9-1' if lenta else ''} | p={p} | dT={dT}"] = caso(OD['V12_mV'], OD['k_mV_derivado'], Vhs, ks, dT, p)
out['umbral_por_sodio_v2'] = res
def cuenta(filtro):
    sel = [v for k, v in res.items() if filtro(k)]
    return dict(n=len(sel), reposo_estable=sum(v['reposo_punto_fijo_estable'] for v in sel), clase3=sum(v['clase3_sin_banda_tonica'] for v in sel),
                reposo_estable_y_clase3=sum(v['reposo_punto_fijo_estable'] and v['clase3_sin_banda_tonica'] for v in sel),
                distancia_reposo_mV=[min(v['distancia_umbral_reposo_mV'] for v in sel), max(v['distancia_umbral_reposo_mV'] for v in sel)])
out['umbral_resumen'] = {g: cuenta(lambda k, g=g: all(x in k for x in g.split('&'))) for g in
    ('rap | p=0.0', 'rap | p=0.1', 'rap | p=0.14', 'rap+lenta | p=0.0', 'rap+lenta | p=0.1', 'rap+lenta | p=0.14', 'ODowd rapida | p=0.1', 'ODowd rapida + lenta 9-1 | p=0.1')}

# 4) P1: geometría (datos/3b/ajuste/geometria_full.json) frente a rho de la carga
fG = os.path.join(AJ, 'geometria_full.json'); G = json.load(open(fG)); out['entradas'][os.path.relpath(fG, EQ)] = sha(fG)
out['P1_geometria'] = {c: dict(rho_area=round(g['area_soma_um2'] / g['area_arbol_um2'], 4), rho_radio_mediano=round(g['area_soma_um2'] / g['area_arbol_radio_mediano_um2'], 4),
                               C_total_pF_Cm1=round(g['area_total_um2'] * 0.01, 0)) for c, g in G['celulas'].items()}
out['P1_prediccion'] = 'rho_geo entre 0,004 y 0,04 (plan-B v1, §5)'

# 5) B2-d: distancia al umbral en el árbol que implican J3-S (Salman) y J3-3C, con la transferencia soma->árbol de cada registro.
#    Independiente del LJP (umbral y voltaje previo se desplazan igual). ⚪ cuenta tosca: Vpre = mediana de la célula, sin R_e.
fR = os.path.join(EQ, 'banco', 'm3b', 'examen', 'reales_ajuste.json'); RA = json.load(open(fR)); out['entradas'][os.path.relpath(fR, EQ)] = sha(fR)
nombres = {'A-N5': 'ABAF-N5', 'A-N7': 'ABAF-N7', 'A-N8': 'ABAF-N8', 'S-N2': '5HT-N2'}
d = {}
for k, th in RA['rasgos']['J3-S']['por_celula'].items():
    c = S['J1_J3_por_celula'][nombres[k]]; t = cel[nombres[k]]['trans_soma_arbol']
    d[k] = dict(J3S_mV=th, Vpre_mV=round(c['Vpre_mV_mediana'], 1), distancia_soma_mV=round(th - c['Vpre_mV_mediana'], 1), trans_soma_arbol=t,
                distancia_arbol_mV=round((th - c['Vpre_mV_mediana']) * t, 1))
t3 = dos_comp(2.0, out['3C']['ajuste_lento']['tau_ms'], out['3C']['w_fraccion_rapida'])['trans_soma_arbol']
d['3C (máximo sin disparo, cota inferior)'] = dict(distancia_soma_mV=round(VJ3 - out['3C']['V0_mV'], 1), trans_soma_arbol=round(t3, 3), distancia_arbol_mV=round((VJ3 - out['3C']['V0_mV']) * t3, 1))
out['B2d_distancia_umbral_arbol'] = d
# J4 en el soma -> salto en el árbol (B2-d) y delta
J4 = RA['rasgos']['J4']['real']; tN5 = cel['ABAF-N5']['trans_soma_arbol']
out['J4_a_delta'] = {f'dT={dT}': dict(B1_delta=round(1 - np.exp(-J4 / dT), 3), B2d_salto_arbol_mV=round(J4 * tN5, 3), B2d_delta=round(1 - np.exp(-J4 * tN5 / dT), 4)) for dT in (3.0, 5.5, 7.5)}
json.dump(out, open(os.path.join(AQUI, 'salida', 'cuentas_f0.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: out[k] for k in ('salman_resumen', '3C', 'umbral_resumen', 'P1_geometria', 'B2d_distancia_umbral_arbol', 'J4_a_delta')}, ensure_ascii=False, indent=1))
