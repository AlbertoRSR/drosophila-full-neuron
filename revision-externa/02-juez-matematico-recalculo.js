// Juez matemático (revisión externa, 26/11/2026). Copia de banco/f3/puntuacion.js (líneas 1-55, sin cambios) + remuestreo (bootstrap) de semillas para fase 1 y r4 60/30.
// Uso (desde equipo/): node revision-externa/02-juez-matematico-recalculo.js banco/registros/fase3/modelos_final.json --reposo -61.8
// Variables: F1REPOSO=1 (la fase 1 también puntúa el reposo), SUELO=-6.9 (suelo de la regla v3 original). NO simula: solo relee semillas.
// banco/f3/puntuacion.js — PUNTUACIÓN GLOBAL de la fase 3 (regla 20261123-0035-matematico-fase3-v3 + adendas; banco, 23/11/2026). Ligero: NO simula.
// Uso: node banco/f3/puntuacion.js modelos.json [--sin Seki|tiempos|voltaje] [--suelo-recuentos X]
//   modelos.json = [{ nombre, gdl: { continuos, elecciones: [k, …], parche_gdl }, cadena: [rutas f2c_*.json (mezcla: se juntan semillas, pesos iguales)],
//                    curva: ruta f2_curva_*.json, A: g_r elegida (nS) }]
// Puntuación = Σ peso·LL − penalización (1 por continuo, ln k por elección, 2 por gdl de parche). Suelo por diana −4,1 (adenda 3).
// gdl COMPLETOS (adenda 3 §8.1): preset 'motor2' = 9 continuos + ln 2 (motor) + ln 18 (combinación) + ln 3 (P) ≈ 13,7; 'fase1' = 9 continuos + ln 2 ≈ 9,7; más los del módulo.
// LL por tipo (§2 de la regla):
//   recuentos (D8, D9, D10, pausa 1,025–2,07 s): log P(recuento real) del histograma de semillas con +0,5 por casilla (casillas 0 … máx(semillas, real) + 1);
//   continuas (D11, D12, DD, D15 ×3, D5): normal con media y sd de las semillas, sd ampliada por el error de lectura (√(sd² + e²));
//   D7 (primer cruce): masa de las semillas en 0,169 ± 0,02 s con +0,5 / (N + 1); sin disparo o < 30 ms = fuera de la ventana;
//   D14 (cota inferior): log de la fracción de semillas con altura en el soma ≥ real − error (+0,5 / (N + 1));
//   Seki (× 0,5 el bloque): −χ²/2 del umbral (DE 7,9) y la anchura (DE 0,40), curva inicial 0,6 × 5 puntos (−35 … −15), tardía 0,6 × 3 (−25/−20/−15) + ceros (−35/−30) 0,6.
// Exigidas (fuera si fallan): D17 sin disparos en las semillas, 10 s a −62 mV sin disparo, pasivo posible.
'use strict'
const fs = require('fs'), path = require('path'), E = '~/jarvis-hud/fly/fusion/ln/equipo'
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js'))
const arg = process.argv.slice(2), sin = arg.includes('--sin') ? arg[arg.indexOf('--sin') + 1] : null
const SUELO = (process.env.SUELO? +process.env.SUELO : -4.1), SUELO_RC = SUELO   // adenda 3 §8.3 (corrección 5 de la rev. 40): el MISMO suelo para todas las dianas, max(LL, −4,1)
const RM = L.real3C(), REPOSO = arg.includes('--reposo') ? +arg[arg.indexOf('--reposo') + 1] : null, REPOSO_E = arg.includes('--reposo-error') ? +arg[arg.indexOf('--reposo-error') + 1] : 3   // adenda 6: diana del reposo libre en el cuerpo (valor de la S2A, el que diga el director)
const SIN_D4 = arg.includes('--sinD4'), INFORMAR = arg.includes('--informar')   // --informar: puntúa aunque falle una exigida (solo información)
{ const LL = L.B.LECT.vector, R = LL.real(), mid = R.cols.lo.map((x, k) => (x + R.cols.hi[k]) / 2), col = t => { let b = 0; for (let k = 1; k < R.cols.T.length; k++) if (Math.abs(R.cols.T[k] - t) < Math.abs(R.cols.T[b] - t)) b = k; return mid[b] }
  RM.D4_v30 = col(0.030); RM.D4_v50f3 = col(0.050); RM.D4_v100 = col(0.100) }   // D4 de la real con la MISMA lectura que el modelo
const media = a => a.reduce((x, y) => x + y, 0) / a.length, sdv = a => { const m = media(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)) }
function llRecuento(real, xs) { const K = Math.max(real, ...xs) + 1, n = new Array(K + 1).fill(0.5); for (const x of xs) n[x] += 1; return Math.log(n[real] / n.reduce((a, b) => a + b, 0)) }
function llNormal(real, xs, e) { const v = xs.filter(Number.isFinite); if (v.length < 0.5 * xs.length || v.length < 2) return -Infinity; const s = Math.sqrt(sdv(v) ** 2 + e * e); return -0.5 * ((real - media(v)) / s) ** 2 - Math.log(s * Math.sqrt(2 * Math.PI)) }
function llD7(xs) { const dentro = xs.filter(t => Number.isFinite(t) && t >= 0.03 && Math.abs(t - 0.169) <= 0.02).length; return Math.log((dentro + 0.5) / (xs.length + 1)) }
function llCota(real, e, xs) { const ok = xs.filter(x => Number.isFinite(x) && x >= real - e).length; return Math.log((ok + 0.5) / (xs.length + 1)) }
const D4 = JSON.parse(fs.readFileSync(path.join(E, 'banco', 'seki2_panel4.json'), 'utf8')).paneles.D4
const fi = D4.lleno.map(p => Math.max(0, p.f_Hz)), si = D4.lleno.map(p => p.SE_Hz + 0.05), ft = D4.hueco.map(p => Math.max(0, p.f_Hz)), st = D4.hueco.map(p => p.SE_Hz + 0.05)
// rejilla −50 … −15 (índices 0–7): inicial en −35…−15 (3–7); tardía −25/−20/−15 (5–7); ceros de la tardía en −35/−30 (3–4)
function dianas(m) {
  const S = m._sem, C = m._curva, sk = m._seki, d = {}
  const tiempos = ['D7', 'D8', 'D9', 'D10', 'pausa'], P = 0.6
  d.D7 = { bloque: 'tiempos', peso: P, ll: llD7(S.map(s => s.D7_primer)) }
  d.D8 = { bloque: 'tiempos', peso: P, ll: llRecuento(RM.D8_grupo_05_1, S.map(s => s.D8_grupo_05_1)), rc: true }
  d.D9 = { bloque: 'tiempos', peso: P, ll: llRecuento(RM.D9_tras2, S.map(s => s.D9_tras2)), rc: true }
  d.D10 = { bloque: 'tiempos', peso: P, ll: llRecuento(RM.D10_total, S.map(s => s.D10_total)), rc: true }
  d.pausa = { bloque: 'tiempos', peso: P, ll: llRecuento(RM.V_1a2, S.map(s => s.V_1a2)), rc: true }
  d.D11 = { bloque: 'voltaje', peso: 1, ll: llNormal(RM.D11_vmax, S.map(s => s.D11_vmax), 0.5) }
  d.D12 = { bloque: 'voltaje', peso: 1, ll: llNormal(RM.D12_antesTardios, S.map(s => s.D12_antesTardios), 0.5) }
  d.DD = { bloque: 'voltaje', peso: 1, ll: llNormal(RM.DD_deriva, S.map(s => s.DD_deriva), 0.15) }
  for (const k of ['D15_v_01', 'D15_min', 'D15_media_08_18']) d[k] = { bloque: 'voltaje', peso: 1 / 3, ll: llNormal(RM[k], S.map(s => s[k]), 0.5) }
  d.D5 = { bloque: 'voltaje', peso: 1, ll: llNormal(RM.D5_cambio, S.map(s => s.D5_cambio), 0.5) }
  if (!SIN_D4) for (const k of ['D4_v30', 'D4_v50f3', 'D4_v100']) d[k] = { bloque: 'voltaje', peso: 1 / 3, ll: llNormal(RM[k], S.map(s => s[k]), 1.5) }   // adenda 4 §9.3 / 4b: ±1,5 mV (I·Ra)
  if (m._d17Puntua) d.D17 = { bloque: 'voltaje', peso: 1, ll: llRecuento(0, S.map(s => s.D17_disp)), rc: true }   // adenda 5: disparos en 2 s de reposo frente a 0; peso 1 ⚪ (la adenda no lo fija: el de una diana de voltaje)
  if (REPOSO != null && (process.env.F1REPOSO || !m.reposoConstruccion)) d.reposo = { bloque: 'voltaje', peso: 1, ll: llNormal(REPOSO, S.map(s => s.D17_v), REPOSO_E) }   // adenda 6; motor 1: reposo de construcción → no se le resta (no puntúa)
  d.D14 = { bloque: 'voltaje', peso: 0.5, ll: llCota(27.5, 0.5, S.map(s => s.D14_altura_soma)) }
  const z2 = (x, mu, e) => Number.isFinite(x) ? ((x - mu) / e) ** 2 : Infinity
  d.seki_umbral = { bloque: 'Seki', peso: 0.5, ll: -0.5 * z2(sk.umbral, -36.0, 7.9) }
  d.seki_anchura = { bloque: 'Seki', peso: 0.5, ll: -0.5 * z2(sk.anchura, 2.12, 0.40) }
  if (C) { for (const k of [3, 4, 5, 6, 7]) d['seki_ini_' + k] = { bloque: 'Seki', peso: 0.5 * 0.6, ll: -0.5 * z2(C.curva[k], fi[k], si[k]) }
    for (const k of [5, 6, 7]) d['seki_tar_' + k] = { bloque: 'Seki', peso: 0.5 * 0.6, ll: -0.5 * z2(C.tardia[k], ft[k], st[k]) }
    d.seki_tar_ceros = { bloque: 'Seki', peso: 0.5 * 0.6, ll: -0.5 * (z2(C.tardia[3], ft[3], st[3]) + z2(C.tardia[4], ft[4], st[4])) } }
  for (const x of Object.values(d)) { const s = x.rc ? SUELO_RC : SUELO; x.llSuelo = Math.max(x.ll, s) }
  return d }
const ms = JSON.parse(fs.readFileSync(arg[0], 'utf8')).filter(m => ['fase1_V1_A2', 'motor3_r4_d200_60_30_A3'].includes(m.nombre))
for (const m of ms) { m._cad = m.cadena.map(f => JSON.parse(fs.readFileSync(path.resolve(f), 'utf8'))); m._sem0 = m._cad.flatMap(c => c.semillas || []); m._seki = (m._cad.find(c => c.seki) || {}).seki || {}
  const C = JSON.parse(fs.readFileSync(path.resolve(m.curva), 'utf8')); m._curva = C.porA.find(x => x.A === m.A); m._d17Puntua = false }
const pen = { fase1_V1_A2: 11.10, motor3_r4_d200_60_30_A3: 16.42 }
let rnd = 12345; const U = () => (rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648
const res = {}; for (const m of ms) res[m.nombre] = []
for (let r = 0; r < (process.env.R? +process.env.R:300); r++) for (const m of ms) { const N = m._sem0.length; m._sem = r === 0 ? m._sem0 : Array.from({ length: N }, () => m._sem0[Math.floor(U() * N)])
  const d = dianas(m); res[m.nombre].push(Object.values(d).reduce((a, x) => a + x.peso * x.llSuelo, 0) - pen[m.nombre]) }
const est = a => { const b = a.slice(1).sort((x, y) => x - y); return `orig ${a[0].toFixed(2)} boot media ${(b.reduce((x, y) => x + y, 0) / b.length).toFixed(2)} 5%-95% [${b[14].toFixed(2)}, ${b[284].toFixed(2)}]` }
for (const k in res) console.log(k, est(res[k]))
const df = res.fase1_V1_A2.map((x, i) => x - res.motor3_r4_d200_60_30_A3[i]); console.log('diferencia f1 - r4', est(df), 'P(r4 gana)', df.slice(1).filter(x => x < 0).length / 299)
