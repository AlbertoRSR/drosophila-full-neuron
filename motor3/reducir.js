// motor3/reducir.js — REDUCTOR de la morfología de FlyWire a un árbol de ≈ 60–150 compartimentos para el motor 3 (ingeniero, 23/11/2026).
// No simula la neurona: geometría + admitancia pasiva (números complejos). Ligero (< 1 min) → se corre en el servidor (REMOTO=0) o en el PC.
// Uso: node motor3/reducir.js [SWC=ruta] [SIN=sinapsis.csv] [ID=609282825] [SALIDA=motor3/arbol-7178.json]
// Diseño (informes/ingenieria-motor3.md §3.1):
//   · DETALLE: soma (esfera) → tronco hasta la 1.ª bifurcación grande (tramos ≤ LT µm) → los DOS brazos de esa bifurcación siguiendo en cada rama
//     la de más cable hasta DMAX µm por el cable (tramos ≤ LP µm). Clases: 'cuerpo' (soma y cuello hasta 20 µm ⚪, como la «parte cercana»),
//     'siz' (tronco 20 µm–bifurcación: zona 'tronco'; brazos: zona 'primaria'), 'ramas' (equivalentes).
//   · Cada subárbol que sale del detalle → EQUIVALENTE de 2 compartimentos en serie (A, B) con la MISMA superficie total (misma C y misma fuga con Rm
//     uniforme) y tres números (fracción de superficie de A, R axial hasta A, R axial A→B) ajustados para que su admitancia de entrada sea la del
//     subárbol real a 0, 10, 100 y 1000 Hz (con Ri y Rm de referencia). Es un ajuste a la propia morfología: 0 gdl de datos.
//   · Sinapsis de ENTRADA de FlyWire (sin autapsis) → nodo más cercano (rejilla de 3 µm) → compartimento (en un equivalente: A o B según la
//     distancia eléctrica dentro del subárbol, con la misma fracción de superficie).
// Supuestos ⚪: radio mínimo RMIN 0,1 µm (FlyWire no es fiable por debajo); pinchos del soma quitados (geometria-7178 §0).
'use strict'
const fs = require('fs'), path = require('path'), E = path.join(__dirname, '..'), env = process.env
const SWC = env.SWC || path.join(E, 'ingenieria', 'geometria', '720575940609282825.swc'), SIN = env.SIN || path.join(E, 'descargas', 'geometria', 'sinapsis_7178.csv')
const ID = env.ID || '609282825', SALIDA = env.SALIDA || path.join(__dirname, 'arbol-7178.json')
const RMIN = +(env.RMIN || 0.1), LT = +(env.LT || 5), LP = +(env.LP || 10), DMAX = +(env.DMAX || 150), DCUELLO = 20, CMAX = +(env.CMAX || 2000), CMIN = +(env.CMIN || 50), LN = +(env.LN || 20)
// V6 (técnico, 26/11/2026; informes/biologia-v6.md §5.1): TAU_REF=<ms> y CM=<µF/cm²> (Cm FIJA sobre la superficie real, en el ajuste y en
//   la salida, en vez de «C total 595 pF»). Sin ellas: como siempre (295 ms y C total 595 pF), bit a bit.
const CM_FIJA = env.CM ? +env.CM : null
const PESO_DC = +(env.PESO_DC || 1)   // V6: peso del ajuste en continua (0 Hz) frente a 10/100/1000 Hz; 1 = como siempre
const RI_REF = 164, CTOT = 595, TAU_REF = +(env.TAU_REF || 295), FREQ = [0, 10, 100, 1000]   // referencia del ajuste (Rin ≈ 605 MΩ con Ri 164; informes/ingenieria-motor3.md §2.1)
const f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
// ---------------- leer y limpiar
const L = fs.readFileSync(SWC, 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.trim().split(/\s+/).map(Number))
const idOf = new Map(); L.forEach((r, k) => idOf.set(r[0], k)); const n0 = L.length
const X = L.map(r => r[2] / 1000), Y = L.map(r => r[3] / 1000), Z = L.map(r => r[4] / 1000), R0 = L.map(r => r[5] / 1000), P0 = L.map(r => (r[6] < 0 ? -1 : idOf.get(r[6])))
const raiz = P0.findIndex(p => p < 0), h0 = Array.from({ length: n0 }, () => []); for (let k = 0; k < n0; k++) if (P0[k] >= 0) h0[P0[k]].push(k)
const d0 = k => Math.hypot(X[k] - X[P0[k]], Y[k] - Y[P0[k]], Z[k] - Z[P0[k]])
const ord0 = []; { const st = [raiz]; while (st.length) { const k = st.pop(); ord0.push(k); for (const h of h0[k]) st.push(h) } }
const cab0 = new Float64Array(n0); for (let q = ord0.length - 1; q >= 1; q--) { const k = ord0[q]; cab0[k] += d0(k); cab0[P0[k]] += cab0[k] }
const tronco0 = h0[raiz].slice().sort((a, b) => cab0[b] - cab0[a])[0]
const keep = [raiz]; { const st = [tronco0]; while (st.length) { const k = st.pop(); keep.push(k); for (const h of h0[k]) st.push(h) } }
const nv = new Int32Array(n0).fill(-1); keep.forEach((k, i) => nv[k] = i); const N = keep.length
const par = new Int32Array(N), len = new Float64Array(N), rr = new Float64Array(N), x = new Float64Array(N), y = new Float64Array(N), z = new Float64Array(N)
for (let i = 0; i < N; i++) { const k = keep[i]; par[i] = i ? nv[P0[k]] : -1; len[i] = i ? d0(k) : 0; rr[i] = i ? Math.max(RMIN, R0[k]) : R0[raiz]; x[i] = X[k]; y[i] = Y[k]; z[i] = Z[k] }
const hij = Array.from({ length: N }, () => []); for (let i = 1; i < N; i++) hij[par[i]].push(i)
const dcab = new Float64Array(N); for (let i = 1; i < N; i++) dcab[i] = dcab[par[i]] + len[i]
const cab = new Float64Array(N); for (let i = N - 1; i >= 1; i--) { cab[i] += len[i]; cab[par[i]] += cab[i] }
// tramo par→i: ∫dl/(π r1 r2) (µm⁻¹) y superficie lateral; mitad a cada extremo (el primer tramo desde el soma usa el radio del hijo en los dos extremos)
const dcab0 = i => dcab[i]
const intA = new Float64Array(N), area = new Float64Array(N), linkA = new Float64Array(N); area[0] = 4 * Math.PI * rr[0] ** 2
for (let i = 1; i < N; i++) { const a = par[i] === 0 ? rr[i] : rr[par[i]], b = rr[i], l = Math.max(len[i], 1e-3); intA[i] = l / (Math.PI * a * b); const s = dcab0(i) <= rr[0] ? 0 : Math.PI * (a + b) * l; linkA[i] = s; area[par[i]] += s / 2; area[i] += s / 2 }   // ⚪ cilindro (sin la pendiente: la malla del soma da saltos de radio 6→0,5 µm que inflaban la superficie ×20); dentro del radio del soma, 0 (ya está en la esfera)
const areaTot = area.reduce((s, a) => s + a, 0), Cm = env.CMFIT ? +env.CMFIT : CM_FIJA !== null ? CM_FIJA : CTOT / (areaTot * 1e-2), Rm_ref = TAU_REF / Cm   // kΩ·cm²; CMFIT = la Cm FINAL (segunda pasada), para que el ajuste use la misma membrana que el motor
// ---------------- detalle: tronco y brazos
let B = 1; for (;;) { const gr = hij[B].filter(c => cab[c] > 100); if (gr.length > 1 || !hij[B].length) break; B = hij[B].slice().sort((a, b) => cab[b] - cab[a])[0] }
const brazos = hij[B].filter(c => cab[c] > 100).sort((a, b) => cab[b] - cab[a]).slice(0, 2)
const esDet = new Uint8Array(N), camino = []   // camino: listas de nodos del detalle en orden
{ const t = [0]; let k = 1; t.push(k); while (k !== B) { k = hij[k].slice().sort((a, b) => cab[b] - cab[a])[0]; t.push(k) } camino.push(t) }
for (const b0 of brazos) { const t = [b0]; let k = b0; while (hij[k].length) { const nx = hij[k].slice().sort((a, b) => cab[b] - cab[a])[0]; if (dcab[nx] > DMAX) break; k = nx; t.push(k) } camino.push(t) }
for (const t of camino) for (const k of t) esDet[k] = 1
// núcleo (⚪): todo nodo con más de CMAX µm de cable aguas abajo entra también en el detalle (así ningún equivalente carga más de CMAX µm)
const nucleo = []; for (let k = 1; k < N; k++) if (!esDet[k] && cab[k] > CMAX) { esDet[k] = 2; nucleo.push(k) }
// ---------------- compartimentos del detalle
const comps = []   // { nombre, clase, zona, area, padre, intA, dist, nodos: [] }
const compDe = new Int32Array(N).fill(-1)
comps.push({ nombre: 'cuerpo', clase: 'cuerpo', zona: 'soma', area: area[0], padre: -1, intA: 0, dist: 0, nodos: [0] }); compDe[0] = 0
const claseDe = (d, enBrazo) => (d <= DCUELLO ? ['cuerpo', 'cuello'] : enBrazo ? ['siz', 'primaria'] : ['siz', 'tronco'])
camino.forEach((t, ic) => { const enBrazo = ic > 0, Lmax = enBrazo ? LP : LT; let cur = -1, acc = 0
  for (const k of t) { if (k === 0) continue
    if (!enBrazo && dcab[k] <= rr[0]) { comps[0].area += area[k]; compDe[k] = 0; continue }   // dentro del radio del soma: es el soma
    const [cl, zo] = claseDe(dcab[k], enBrazo), pc = compDe[par[k]]
    const nuevo = cur < 0 || acc + len[k] > Lmax || comps[cur].clase !== cl || comps[cur].zona !== zo || (pc !== cur)
    if (nuevo) { comps.push({ nombre: '', clase: cl, zona: zo, area: 0, padre: pc, intA: 0, dist: dcab[k], nodos: [] }); cur = comps.length - 1; acc = 0 }
    const c = comps[cur]; c.area += area[k]; c.intA += intA[k]; c.nodos.push(k); compDe[k] = cur; acc += len[k] } })
// núcleo: en preorden (padre antes que hijo); tramos ≤ LN µm, clase ramas
{ let cur = -1, acc = 0; for (const k of nucleo) { const pc = compDe[par[k]]
    if (cur < 0 || pc !== cur || acc + len[k] > LN || hij[par[k]].filter(c => esDet[c]).length > 1) { comps.push({ nombre: '', clase: 'ramas', zona: 'nucleo', area: 0, padre: pc, intA: 0, dist: dcab[k], nodos: [] }); cur = comps.length - 1; acc = 0 }
    const c = comps[cur]; c.area += area[k]; c.intA += intA[k]; c.nodos.push(k); compDe[k] = cur; acc += len[k] } }
// (nota: al fundir nodos, la R axial del tramo entra entera en la unión con el compartimento anterior: error ≤ medio tramo, < 5 % con tramos de 5–10 µm)
// ---------------- subárboles que salen del detalle → equivalentes de 2 compartimentos
const raices = []; for (let k = 0; k < N; k++) if (esDet[k] || k === 0) for (const c of hij[k]) if (!esDet[c]) raices.push(c)
const C = (re, im) => ({ re, im }), add = (a, b) => C(a.re + b.re, a.im + b.im), mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re)
const inv = a => { const d = a.re * a.re + a.im * a.im; return C(a.re / d, -a.im / d) }
const ser = (gax, Ysub) => inv(add(C(1 / gax, 0), inv(Ysub)))   // admitancia vista a través de una conductancia axial en serie
const gAx = ia => 1000 / (RI_REF * ia * 1e-2), yMem = (a, w) => C(a * 1e-2 / Rm_ref, a * 1e-2 * Cm * w)   // nS; ω en rad/ms
const W = FREQ.map(fz => 2 * Math.PI * fz / 1000)
function Ysubarbol(r) {   // admitancia de entrada (desde el padre de r, incluyendo el tramo par→r) a cada frecuencia; recorrido postorden
  const ord = []; { const st = [r]; while (st.length) { const k = st.pop(); ord.push(k); for (const c of hij[k]) st.push(c) } }
  const Yk = new Map(); for (let q = ord.length - 1; q >= 0; q--) { const k = ord[q]; const v = W.map((w, j) => { let s = yMem(area[k], w); for (const c of hij[k]) s = add(s, Yk.get(c)[j]); return ser(gAx(intA[k]), s) }); Yk.set(k, v) }
  return { Y: Yk.get(r), ord } }
function Yeq(p, A, w) { const [phi, ia, ib] = p, yA = yMem(A * phi, w), yB = yMem(A * (1 - phi), w); return ser(gAx(ia), add(yA, ser(gAx(ib), yB))) }
function nelder(F, x0, it = 400) { const n = x0.length; let S = [x0.slice()]; for (let i = 0; i < n; i++) { const v = x0.slice(); v[i] += 0.5; S.push(v) }
  let Fs = S.map(F); for (let k = 0; k < it; k++) { const o = S.map((s, i) => i).sort((a, b) => Fs[a] - Fs[b]); S = o.map(i => S[i]); Fs = o.map(i => Fs[i])
    const c = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c[j] += S[i][j] / n
    const pt = t => c.map((v, j) => v + t * (S[n][j] - v)), xr = pt(-1), fr = F(xr)
    if (fr < Fs[0]) { const xe = pt(-2), fe = F(xe); if (fe < fr) { S[n] = xe; Fs[n] = fe } else { S[n] = xr; Fs[n] = fr } }
    else if (fr < Fs[n - 1]) { S[n] = xr; Fs[n] = fr }
    else { const xc = pt(0.5), fc = F(xc); if (fc < Fs[n]) { S[n] = xc; Fs[n] = fc } else for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, j) => S[0][j] + 0.5 * (v - S[0][j])); Fs[i] = F(S[i]) } }
    if (Math.abs(Fs[n] - Fs[0]) < 1e-12) break }
  return { x: S[0], F: Fs[0] } }
let peor = 0; const ajustes = []
let absorbidos = 0, cabAbs = 0, quitados = 0, cabQ = 0, areaQ = 0; const quitado = new Uint8Array(N), areaAdj = Float64Array.from(area)
for (const r of raices) { const { Y: Yt, ord } = Ysubarbol(r), A = ord.reduce((s, k) => s + area[k], 0), pc = compDe[par[r]]
  if (cab[r] < CMIN && dcab[par[r]] <= DCUELLO) { for (const k of ord) { compDe[k] = pc; quitado[k] = 1 } comps[pc].area -= linkA[r] / 2; areaAdj[par[r]] -= linkA[r] / 2; quitados++; cabQ += cab[r]; areaQ += A; continue }   // ⚪ artefacto de la malla del soma (como los «pinchos», geometria-7178 §0): se QUITA
  if (cab[r] < CMIN) { comps[pc].area += A; for (const k of ord) compDe[k] = pc; absorbidos++; cabAbs += cab[r]; continue }   // ⚪ eléctricamente corto (≪ λ): su membrana va al compartimento de unión
  // distancia eléctrica de cada nodo dentro del subárbol (R axial desde par[r]) para repartir las sinapsis entre A y B
  const Rp = new Map(); for (const k of ord) Rp.set(k, (k === r ? 0 : Rp.get(par[k])) + intA[k])
  const toP = q => [1 / (1 + Math.exp(-q[0])), Math.exp(q[1]), Math.exp(q[2])]
  const obj = q => { const p = toP(q); let s = 0; W.forEach((w, j) => { const a = Yeq(p, A, w), b = Yt[j], ra = Math.hypot(a.re, a.im) / Math.hypot(b.re, b.im), fa = Math.atan2(a.im, a.re) - Math.atan2(b.im, b.re); s += (j === 0 ? PESO_DC : 1) * (Math.log(ra) ** 2 + fa * fa) }); return s }   // PESO_DC (V6): peso de 0 Hz (1 = como siempre)
  const mR = ord.reduce((s, k) => s + area[k] * Rp.get(k), 0) / A
  let best = null; for (const q0 of [[0, Math.log(intA[r] + 0.3 * mR), Math.log(0.7 * mR + 1e-3)], [-1, Math.log(intA[r] + 0.1 * mR), Math.log(mR + 1e-3)], [1, Math.log(intA[r] + 0.5 * mR + 1e-3), Math.log(0.5 * mR + 1e-3)]]) { const s = nelder(obj, q0, 600); if (!best || s.F < best.F) best = s }
  const p = toP(best.x); peor = Math.max(peor, best.F)
  const err = W.map((w, j) => { const a = Yeq(p, A, w), b = Yt[j]; return Math.hypot(a.re - b.re, a.im - b.im) / Math.hypot(b.re, b.im) })
  // reparto de nodos: los de menor R hasta la fracción phi de la superficie → A; el resto → B
  const srt = ord.slice().sort((a, b) => Rp.get(a) - Rp.get(b)); let acc = 0; const enA = new Set(); for (const k of srt) { if (acc < p[0] * A) enA.add(k); acc += area[k] }
  const ia = comps.length; comps.push({ nombre: '', clase: 'ramas', zona: 'equivalente', area: A * p[0], padre: pc, intA: p[1], dist: dcab[r], nodos: [], raiz: r, cable: cab[r] })
  const ib = comps.length; comps.push({ nombre: '', clase: 'ramas', zona: 'equivalente', area: A * (1 - p[0]), padre: ia, intA: p[2], dist: dcab[r], nodos: [], raiz: r, cable: cab[r] })
  for (const k of ord) { const c = enA.has(k) ? ia : ib; compDe[k] = c }
  ajustes.push({ raiz_dist: +dcab[r].toFixed(1), cable: +cab[r].toFixed(0), area: +A.toFixed(0), phi: +p[0].toFixed(3), errores_rel: err.map(e => +e.toFixed(4)) }) }
// ---------------- sinapsis de entrada → nodo más cercano → compartimento
let nSin = 0, nFuera = 0, errMax = 0; const sinC = new Float64Array(comps.length)
// TIPOS (ronda 5): transmisor de la neurona PRE de cada sinapsis (neuronas_fusion.csv.gz, columna transmisor; id corto = últimas 9 cifras del root FAFB)
//   acetylcolina → exc; GABA y glutamato (GluCl, inhibidor en la mosca) → inh; el resto (histamina, serotonina, octopamina, sin asignar…) → otros
let TIPO = null; const SINT = { exc: new Float64Array(comps.length), inh: new Float64Array(comps.length), otros: new Float64Array(comps.length) }
if (env.TIPOS) { TIPO = new Map(); const z = require('zlib').gunzipSync(fs.readFileSync(env.TIPOS)).toString('utf8').split('\n'), cab = z[0].split(','), iR = cab.indexOf('root_id_fafb'), iT = cab.indexOf('transmisor')
  for (const l of z.slice(1)) { const c = l.split(','); if (c[iR]) TIPO.set(c[iR].slice(-9), c[iT]) } }
if (fs.existsSync(SIN)) { const G = 3, tab = new Map(), key = (a, b, c) => `${a},${b},${c}`
  for (let k = 0; k < N; k++) { const kk = key(Math.floor(x[k] / G), Math.floor(y[k] / G), Math.floor(z[k] / G)); if (!tab.has(kk)) tab.set(kk, []); tab.get(kk).push(k) }
  for (const l of fs.readFileSync(SIN, 'utf8').split('\n')) { if (!l) continue; const r = l.split(','); if (r[11] !== ID || r[10] === ID) continue
    const px = +r[6] / 1000, py = +r[7] / 1000, pz = +r[8] / 1000, cx = Math.floor(px / G), cy = Math.floor(py / G), cz = Math.floor(pz / G); let bk = -1, bd = Infinity
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const v = tab.get(key(cx + a, cy + b, cz + c)); if (v) for (const k of v) { const d = (x[k] - px) ** 2 + (y[k] - py) ** 2 + (z[k] - pz) ** 2; if (d < bd) { bd = d; bk = k } } }
    if (bk < 0) { nFuera++; continue } errMax = Math.max(errMax, Math.sqrt(bd)); sinC[compDe[bk]]++; nSin++
    if (TIPO) { const t = TIPO.get(r[10]) || ''; const cl = /^(acetylcholine|ach)$/i.test(t) ? 'exc' : /^(gaba|glutamate|glut)$/i.test(t) ? 'inh' : 'otros'; SINT[cl][compDe[bk]]++ } } }
// ---------------- nombres y salida
let nS = 0, nR = 0; comps.forEach((c, i) => { if (i === 0) return; c.nombre = c.clase === 'cuerpo' ? `cuello_${i}` : c.clase === 'siz' ? `siz_${nS++}` : `ramas_${nR++}` })
// el soma tiene UN solo hijo (el cuello): f2lib.Ipara usa gu[0] = soma↔hijo
const hijosSoma = comps.filter(c => c.padre === 0).length
const areaFin = comps.reduce((s, c) => s + c.area, 0), CmFin = CM_FIJA !== null ? CM_FIJA : CTOT / (areaFin * 1e-2)
const out = { area_final_um2: +areaFin.toFixed(1), Cm_final_uFcm2: +CmFin.toFixed(4), version: 'arbol motor3 v1', fecha: new Date().toISOString(), fuente: path.basename(SWC), id: ID, supuestos: { RMIN_um: RMIN, CMAX_um: CMAX, CMIN_um: CMIN, LN_um: LN, superficie: 'cilindros sin pendiente; 0 dentro del radio del soma', LT_um: LT, LP_um: LP, DMAX_um: DMAX, DCUELLO_um: DCUELLO, ajuste: { Ri_ref: RI_REF, tau_ref_ms: TAU_REF, Cm_uFcm2: +Cm.toFixed(4), Rm_ref_kOhmcm2: +Rm_ref.toFixed(1), frecuencias_Hz: FREQ } },
  geometria: { puntos: N, area_um2: +areaTot.toFixed(1), cable_um: +cab[0].toFixed(0), bifurcacion_um: +dcab[B].toFixed(1), brazos_cable_um: brazos.map(b => +cab[b].toFixed(0)) },
  sinapsis_entrada: { n: nSin, fuera: nFuera, error_max_um: +errMax.toFixed(2) }, ajuste_peor_obj: +peor.toFixed(5), ajustes,
  comps: comps.map(c => ({ nombre: c.nombre, clase: c.clase, zona: c.zona, area_um2: +c.area.toFixed(4), padre: c.padre, intA_um: +c.intA.toFixed(6), dist_um: +c.dist.toFixed(2), sinapsis: sinC[comps.indexOf(c)] })) }
fs.writeFileSync(SALIDA, JSON.stringify(out, null, 0))
const cuenta = cl => comps.filter(c => c.clase === cl).length, sz = comps.filter(c => c.clase === 'siz')
console.log(`árbol ${path.basename(SWC)}: ${N} puntos → ${comps.length} compartimentos (cuerpo+cuello ${cuenta('cuerpo')}, siz ${cuenta('siz')} [tronco ${sz.filter(c => c.zona === 'tronco').length}, primarias ${sz.filter(c => c.zona === 'primaria').length}], ramas ${cuenta('ramas')}); bifurcación a ${f(dcab[B], 1)} µm; brazos ${brazos.map(b => f(cab[b], 0)).join(' y ')} µm de cable; hijos del soma ${hijosSoma}`)
console.log(`superficie final ${f(areaFin, 0)} µm² (esqueleto ${f(areaTot, 0)}; el ajuste de admitancias usó Cm ${f(Cm, 4)}) → Cm ${f(CmFin, 4)} µF/cm² para C total ${CTOT} pF; siz: ${f(sz.reduce((s, c) => s + c.area, 0) * CmFin * 1e-2, 2)} pF (tronco ${f(sz.filter(c => c.zona === 'tronco').reduce((s, c) => s + c.area, 0) * CmFin * 1e-2, 2)}, primarias ${f(sz.filter(c => c.zona === 'primaria').reduce((s, c) => s + c.area, 0) * CmFin * 1e-2, 2)}); cuerpo+cuello ${f(comps.filter(c => c.clase === 'cuerpo').reduce((s, c) => s + c.area, 0) * CmFin * 1e-2, 2)} pF`)
console.log(`artefactos del soma quitados (< ${CMIN} µm, unidos a ≤ ${DCUELLO} µm): ${quitados} (${f(cabQ, 0)} µm, ${f(areaQ, 0)} µm²)`)
console.log(`subárboles absorbidos (< ${CMIN} µm): ${absorbidos} (${f(cabAbs, 0)} µm de cable); equivalentes: ${ajustes.length}; núcleo (> ${CMAX} µm aguas abajo): ${comps.filter(c => c.zona === 'nucleo').length} compartimentos`)
console.log(`ajuste de admitancias: peor objetivo ${f(peor, 5)}; error relativo máximo |Y| por frecuencia ${FREQ.map((fz, j) => `${fz} Hz ${f(Math.max(...ajustes.map(a => a.errores_rel[j])) * 100, 2)} %`).join(' · ')}`)
console.log(`sinapsis de entrada: ${nSin} asignadas (${nFuera} sin nodo a ≤ 3 µm de rejilla), error máx ${f(errMax, 2)} µm; en siz ${sz.reduce((s, c) => s + sinC[comps.indexOf(c)], 0)}, en cuerpo ${sinC[0]}`)
console.log(`salida: ${SALIDA}`)
if (TIPO && env.SALIDA_TIPOS) { const tot = k => SINT[k].reduce((a, b) => a + b, 0)
  fs.writeFileSync(env.SALIDA_TIPOS, JSON.stringify({ fuente: 'FlyWire v783, sinapsis de entrada de la 7178 × transmisor de la neurona pre (neuronas_fusion.csv.gz)', criterio: 'exc = acetilcolina; inh = GABA + glutamato; otros = el resto (no entran en el ruido sináptico) ⚪', comps: comps.map(c => c.nombre), exc: Array.from(SINT.exc), inh: Array.from(SINT.inh), otros: Array.from(SINT.otros) }))
  console.log(`tipos: exc ${tot('exc')} · inh ${tot('inh')} · otros ${tot('otros')} → ${env.SALIDA_TIPOS}`) }
// árbol COMPLETO limpio (para la prueba M3-0): mismos nodos y superficies que el reducido, sin artefactos
if (env.COMPLETO) { const vivos = []; for (let k = 0; k < N; k++) if (!quitado[k]) vivos.push(k); const nn = new Int32Array(N).fill(-1); vivos.forEach((k, i) => nn[k] = i)
  fs.writeFileSync(env.COMPLETO, JSON.stringify({ par: vivos.map(k => (k ? nn[par[k]] : -1)), area: vivos.map(k => +areaAdj[k].toFixed(5)), intA: vivos.map(k => +intA[k].toFixed(6)), comp: vivos.map(k => compDe[k]), dist: vivos.map(k => +dcab[k].toFixed(2)), eje: vivos.map(k => (esDet[k] ? 1 : 0)) }))
  console.log(`árbol completo: ${vivos.length} nodos → ${env.COMPLETO}`) }
