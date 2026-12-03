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
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..', '..')
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js'))
const arg = process.argv.slice(2), sin = arg.includes('--sin') ? arg[arg.indexOf('--sin') + 1] : null
const SUELO = -4.1, SUELO_RC = SUELO   // adenda 3 §8.3 (corrección 5 de la rev. 40): el MISMO suelo para todas las dianas, max(LL, −4,1)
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
  if (REPOSO != null && !m.reposoConstruccion) d.reposo = { bloque: 'voltaje', peso: 1, ll: llNormal(REPOSO, S.map(s => s.D17_v), REPOSO_E) }   // adenda 6; motor 1: reposo de construcción → no se le resta (no puntúa)
  d.D14 = { bloque: 'voltaje', peso: 0.5, ll: llCota(27.5, 0.5, S.map(s => s.D14_altura_soma)) }
  const z2 = (x, mu, e) => Number.isFinite(x) ? ((x - mu) / e) ** 2 : Infinity
  d.seki_umbral = { bloque: 'Seki', peso: 0.5, ll: -0.5 * z2(sk.umbral, -36.0, 7.9) }
  d.seki_anchura = { bloque: 'Seki', peso: 0.5, ll: -0.5 * z2(sk.anchura, 2.12, 0.40) }
  if (C) { for (const k of [3, 4, 5, 6, 7]) d['seki_ini_' + k] = { bloque: 'Seki', peso: 0.5 * 0.6, ll: -0.5 * z2(C.curva[k], fi[k], si[k]) }
    for (const k of [5, 6, 7]) d['seki_tar_' + k] = { bloque: 'Seki', peso: 0.5 * 0.6, ll: -0.5 * z2(C.tardia[k], ft[k], st[k]) }
    d.seki_tar_ceros = { bloque: 'Seki', peso: 0.5 * 0.6, ll: -0.5 * (z2(C.tardia[3], ft[3], st[3]) + z2(C.tardia[4], ft[4], st[4])) } }
  for (const x of Object.values(d)) { const s = x.rc ? SUELO_RC : SUELO; x.llSuelo = Math.max(x.ll, s) }
  return d }
function exigidas(m) { const f = []
  for (const c of m._cad) { if (c.imposible) f.push('pasivo imposible (' + c.imposible.slice(0, 60) + ')'); if (c.exigida_10s_m62 && c.exigida_10s_m62.disparos > 0) f.push('dispara a −62 mV'); }
  if (m._sem.some(s => s.D17_disp > 0)) f.push('D17: dispara en reposo')
  if (m._sem.length && m._sem.filter(s => s.D2_disp_antes > 0).length > 0.05 * m._sem.length) f.push('D2: dispara antes del escalón en > 5 % de las semillas')   // adenda 9d
  return f }   // adenda 5b: D17 EXCLUYE; si TODOS los modelos la fallan, puntúa como diana (peso 1)
const modelos = JSON.parse(fs.readFileSync(arg[0], 'utf8')), filas = []
// adenda 5b: ¿fallan D17 TODOS? (se mira antes de puntuar)
const _todosD17 = (() => { let n = 0, t = 0; for (const m of modelos) { const sem = m.cadena.flatMap(f => (JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).semillas || [])); if (!sem.length) continue; t++; if (sem.some(s => s.D17_disp > 0)) n++ } /* los de pasivo imposible (sin semillas) no cuentan */ return t > 0 && n === t })()
if (_todosD17) console.log('adenda 5b: TODOS los modelos fallan D17 → D17 puntúa como diana (peso 1) y no excluye')
for (const m of modelos) {
  m._cad = m.cadena.map(f => JSON.parse(fs.readFileSync(path.resolve(f), 'utf8'))); m._sem = m._cad.flatMap(c => c.semillas || [])
  m._seki = (m._cad.find(c => c.seki) || {}).seki || {}
  if (m.curva) { const C = JSON.parse(fs.readFileSync(path.resolve(m.curva), 'utf8')), a = C.porA.find(x => x.A === m.A) || C.porA.sort((x, y) => x.chi2 - y.chi2)[0]; m._curva = a; m.A = a.A }
  m._d17Puntua = _todosD17
  const ex = exigidas(m).filter(e => !(_todosD17 && e.startsWith('D17'))), d = dianas(m), g0 = m.gdl || {}, PRE = { motor2: { continuos: 9 + 1, elecciones: [3, 31, 3] }, motor3: { continuos: 8 + 1, elecciones: [3, 31, 3] }, motor3_r3b: { continuos: 8 + 1, elecciones: [3, 31, 3, 2] }, motor3_r3c: { continuos: 8 + 1, elecciones: [3, 31, 3, 2] }, motor3_r4: { continuos: 8 + 1, elecciones: [3, 31, 3, 2, 3] }, motor3_r5: { continuos: 8 + 1, elecciones: [3, 31, 3, 2, 3, 4] }, motor3_r6: { continuos: 8 + 1, elecciones: [3, 31, 3, 2, 3, 2] }   /* adenda 11: r4 + ln 2 = 17,11 */   /* adenda 10: + ln 4 */   /* adendas 9/9a: + ln 2 (ronda) + ln 3 (distancia) */   /* PLAN §14.36 (revisión 54, 8b): + ln 2 */,   // adenda 7 §12.3: ln 30 y + ln 2 por «solo tronco»
    fase1: { continuos: 9 + 1, elecciones: [3] } }[g0.preset]   // adenda 4 §9.2 (14,6 / 13,6 / 10,1) + 1 por E_n del ruido de conductancia (adenda 5c), igual en todos || { continuos: 0, elecciones: [] }
  const g = { continuos: PRE.continuos + (g0.continuos || 0), elecciones: [...PRE.elecciones, ...(g0.elecciones || [])], parche_gdl: g0.parche_gdl || 0 }
  const pen = (g.continuos || 0) + (g.elecciones || []).reduce((a, k) => a + Math.log(k), 0) + 2 * (g.parche_gdl || 0)
  const suma = Object.values(d).filter(x => x.bloque !== sin).reduce((a, x) => a + x.peso * x.llSuelo, 0)
  filas.push({ nombre: m.nombre, puntuacion: ex.length && !INFORMAR ? null : suma - pen, suma, pen, exigidas: ex, semillas: m._sem.length, A: m.A, dianas: Object.fromEntries(Object.entries(d).map(([k, x]) => [k, { bloque: x.bloque, peso: +x.peso.toFixed(3), ll: +x.llSuelo.toFixed(3) }])) }) }
filas.sort((a, b) => (b.puntuacion ?? -1e9) - (a.puntuacion ?? -1e9))
const best = filas[0] && filas[0].puntuacion
for (const f of filas) console.log(`${f.nombre.padEnd(40)} ${f.puntuacion === null ? 'FUERA (' + f.exigidas.join('; ') + ')' : f.puntuacion.toFixed(2) + (f.exigidas.length ? ' [falla exigida: ' + f.exigidas.join('; ') + ']' : '')} (suma ${f.suma.toFixed(2)}, penalización ${f.pen.toFixed(2)}, semillas ${f.semillas}${f.A != null ? ', g_r ' + f.A : ''})${best != null && f.puntuacion != null && best - f.puntuacion < 2 ? ' · a < 2 del mejor' : ''}`)
const sal = arg[0].replace(/\.json$/, '') + (sin ? `_sin-${sin}` : '') + (SIN_D4 ? '_sinD4' : '') + (INFORMAR ? '_informar' : '') + (REPOSO != null ? '_adenda6' : '') + '_puntuacion.json'
fs.writeFileSync(sal, JSON.stringify({ fecha: new Date().toISOString(), sin, suelo: SUELO, sueloRecuentos: SUELO_RC, filas }, null, 1)); console.log('→ ' + sal)
