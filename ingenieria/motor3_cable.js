// ingenieria/motor3_cable.js — cuentas de CABLE PASIVO con la morfología de FlyWire de la Full 7178 (para el diseño del motor 3). Ingeniero, 23/11/2026.
// NO simula la neurona (sin canales, sin disparos): solo el árbol pasivo lineal (Hines + Euler implícito), < 1 min → REMOTO=0.
// Datos: descargas/geometria/720575940609282825.swc (FlyWire v783, nm), sinapsis en descargas/geometria/sinapsis_7178.csv (no se usan aquí).
// Supuestos declarados (⚪): radio mínimo RMIN (por defecto 0,1 µm: FlyWire no es fiable por debajo); Cm escalada para que la C total sea 595 pF
// (decisión vigente: 59 471 µm² × 1 µF/cm²) salvo CM=fija; Rm uniforme; Ri 103/164/266 (Gouwens). Se quitan los «pinchos» del soma (geometria-7178 §0).
'use strict'
const fs = require('fs'), path = require('path')
const E = path.join(__dirname, '..'), SWC = path.join(__dirname, 'geometria', '720575940609282825.swc')
const RMIN = +(process.env.RMIN || 0.1), CTOT = 595, f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
// ---- leer
const L = fs.readFileSync(SWC, 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.trim().split(/\s+/).map(Number))
const idOf = new Map(); L.forEach((r, k) => idOf.set(r[0], k))
const n0 = L.length, X = new Float64Array(n0), Y = new Float64Array(n0), Z = new Float64Array(n0), R = new Float64Array(n0), P = new Int32Array(n0)
L.forEach((r, k) => { X[k] = r[2] / 1000; Y[k] = r[3] / 1000; Z[k] = r[4] / 1000; R[k] = r[5] / 1000; P[k] = r[6] < 0 ? -1 : idOf.get(r[6]) })
const raiz = P.findIndex(p => p < 0), hijos = Array.from({ length: n0 }, () => [])
for (let k = 0; k < n0; k++) if (P[k] >= 0) hijos[P[k]].push(k)
const dist = k => Math.hypot(X[k] - X[P[k]], Y[k] - Y[P[k]], Z[k] - Z[P[k]])
// cable de cada subárbol (orden: iterativo)
const orden = []; { const st = [raiz]; while (st.length) { const k = st.pop(); orden.push(k); for (const h of hijos[k]) st.push(h) } }
const cab = new Float64Array(n0); for (let q = orden.length - 1; q >= 0; q--) { const k = orden[q]; if (P[k] >= 0) cab[k] += dist(k); if (P[k] >= 0) cab[P[k]] += cab[k] }
const hs = hijos[raiz].slice().sort((a, b) => cab[b] - cab[a]), tronco = hs[0]
console.log(`SWC: ${n0} puntos; radio del soma ${f(R[raiz])} µm; ${hs.length} hijos del soma; el mayor con ${f(cab[tronco], 0)} µm de cable; los demás (pinchos) suman ${f(hs.slice(1).reduce((s, k) => s + cab[k] + dist(k), 0), 0)} µm (se quitan)`)
// ---- árbol limpio, numerado en preorden (padre antes que hijo)
const keep = [raiz]; { const st = [tronco]; while (st.length) { const k = st.pop(); keep.push(k); for (const h of hijos[k]) st.push(h) } }
const nuevo = new Int32Array(n0).fill(-1); keep.forEach((k, i) => nuevo[k] = i)
const N = keep.length, par = new Int32Array(N), len = new Float64Array(N), rr = new Float64Array(N), xyz = []
for (let i = 0; i < N; i++) { const k = keep[i]; par[i] = i === 0 ? -1 : nuevo[P[k]]; len[i] = i === 0 ? 0 : dist(k); rr[i] = Math.max(RMIN, R[k]) }
rr[0] = R[raiz]
// distancia por el cable desde el centro del soma
const dcab = new Float64Array(N); for (let i = 1; i < N; i++) dcab[i] = dcab[par[i]] + len[i]
// geometría por tramo (de par[i] a i): resistencia axial ∫dl/(π r1 r2) (µm⁻¹) y superficie lateral (µm²), mitad a cada extremo
const intA = new Float64Array(N), area = new Float64Array(N)
area[0] = 4 * Math.PI * rr[0] ** 2
let areaTot = area[0]
for (let i = 1; i < N; i++) { const a = par[i] === 0 ? rr[i] : rr[par[i]], b = rr[i], l = Math.max(len[i], 1e-3)
  intA[i] = l / (Math.PI * a * b); const s = Math.PI * (a + b) * Math.hypot(l, a - b); areaTot += s
  if (par[i] !== 0) area[par[i]] += s / 2; else area[0] += s / 2; area[i] += s / 2 }
const nHojas = (() => { let h = 0; const c = new Int32Array(N); for (let i = 1; i < N; i++) c[par[i]]++; for (let i = 0; i < N; i++) if (!c[i]) h++; return h })()
const nBif = (() => { const c = new Int32Array(N); for (let i = 1; i < N; i++) c[par[i]]++; let b = 0; for (let i = 0; i < N; i++) if (c[i] > 1) b++; return b })()
console.log(`árbol limpio: ${N} puntos, ${nBif} bifurcaciones, ${nHojas} puntas; cable ${f(len.reduce((a, b) => a + b, 0), 0)} µm; superficie (RMIN ${RMIN}) ${f(areaTot, 0)} µm² (soma ${f(4 * Math.PI * rr[0] ** 2, 0)})`)
// ---- solver de Hines (V relativo al reposo; lineal)
// G axial (nS) = 1000 / (Ri[Ω·cm] · intA[µm⁻¹] · 1e4 [µm/cm] / 1e6 [MΩ]) → R_axial(MΩ) = Ri·intA·1e-2 ; C(pF) = Cm·area·1e-2 ; gL(nS) = C/τ
function modelo({ Ri, Cm, tau }) { const g = new Float64Array(N), C = new Float64Array(N), gl = new Float64Array(N)
  for (let i = 0; i < N; i++) { C[i] = Cm * area[i] * 1e-2; gl[i] = C[i] / tau; if (i > 0) g[i] = 1000 / (Ri * intA[i] * 1e-2) } return { g, C, gl } }
function resolver(M, a0, rhs, out) {   // (diag a0[i] + Σ g) V − Σ g V_vecino = rhs ; árbol en preorden
  const d = Float64Array.from(a0), b = Float64Array.from(rhs)
  for (let i = 1; i < N; i++) { d[i] += M.g[i]; d[par[i]] += M.g[i] }
  for (let i = N - 1; i >= 1; i--) { const p = par[i], m = M.g[i] / d[i]; d[p] -= m * M.g[i]; b[p] += m * b[i] }
  out[0] = b[0] / d[0]; for (let i = 1; i < N; i++) out[i] = (b[i] + M.g[i] * out[par[i]]) / d[i]; return out }
function Rin(M, sitio = 0) { const rhs = new Float64Array(N); rhs[sitio] = 1; const V = resolver(M, M.gl, rhs, new Float64Array(N)); return V }   // mV por pA = GΩ ; V en todos
function escalon(M, { I = 50, sitio = 0, T = 500, mira = [0] }) {   // Euler implícito; dt 0,05 ms hasta 20 ms y 0,5 ms después; salida en ms enteros
  let V = new Float64Array(N); const rhs = new Float64Array(N), out = mira.map(() => []); let t = 0, dtp = 0, a0 = null
  const marcas = [1, 2, 5, 10, 19, 30, 50, 100, 180, 250, 400].filter(x => x <= T); let q0 = 0
  while (t < T - 1e-9) { const dt = t < 20 ? 0.05 : 0.5; if (dt !== dtp) { a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]); dtp = dt }
    for (let i = 0; i < N; i++) rhs[i] = M.C[i] / dt * V[i]; rhs[sitio] += I; V = resolver(M, a0, rhs, V); t += dt
    while (q0 < marcas.length && t >= marcas[q0] - 1e-9) { mira.forEach((m, q) => out[q].push(V[m])); q0++ } }
  return { t: marcas, V: out } }
// ---- sitios: punto del tronco más cercano a una distancia por el cable (siguiendo en cada bifurcación la rama con más cable)
const cabN = new Float64Array(N); for (let i = N - 1; i >= 1; i--) { cabN[i] += len[i]; cabN[par[i]] += cabN[i] }
const hijosN = Array.from({ length: N }, () => []); for (let i = 1; i < N; i++) hijosN[par[i]].push(i)
const camino = [0]; { let k = 0; while (hijosN[k].length) { k = hijosN[k].slice().sort((a, b) => cabN[b] - cabN[a])[0]; camino.push(k) } }
const en = d => camino.reduce((b, k) => (Math.abs(dcab[k] - d) < Math.abs(dcab[b] - d) ? k : b), 0)
const SIT = [['soma', 0], ['20 µm', en(20)], ['66 µm (1.ª bif.)', en(66.4)], ['100 µm', en(100)], ['150 µm', en(150)], ['200 µm', en(200)], ['300 µm', en(300)]]
console.log(`camino principal: ${camino.length} puntos hasta ${f(dcab[camino[camino.length - 1]], 0)} µm; radios en el camino a 20/66/100/150/200 µm: ${[20, 66.4, 100, 150, 200].map(d => f(rr[en(d)], 2)).join(' / ')}`)
// R axial acumulada soma→sitio por el camino
const Rax = (Ri, k) => { let s = 0; while (k > 0) { s += Ri * intA[k] * 1e-2; k = par[k] } return s }
if (!process.env.SALTA1) {
// ---- 1) Rin y τ con Rm uniforme (τ 66) y C total 595 pF
const CmEsc = CTOT / (areaTot * 1e-2)
console.log(`\nCm efectiva para C total ${CTOT} pF: ${f(CmEsc, 3)} µF/cm² (superficie del esqueleto ${f(areaTot, 0)} µm²)`)
for (const Ri of [103, 164, 266]) { const M = modelo({ Ri, Cm: CmEsc, tau: 66 }), V = Rin(M)
  console.log(`Ri ${Ri}: Rin(soma) ${f(V[0] * 1000, 0)} MΩ con τ_m 66 ms (Rm uniforme ${f(66 / CmEsc, 1)} kΩ·cm²; aislado-isopotencial daría ${f(66 / CTOT * 1000, 0)} MΩ) · R axial soma→66 µm ${f(Rax(Ri, en(66.4)), 0)} MΩ, →150 µm ${f(Rax(Ri, en(150)), 0)}, →200 µm ${f(Rax(Ri, en(200)), 0)} MΩ`) }
}
// ---- 2) τ_m que hace falta para Rin = 605 MΩ (Rm uniforme), y respuesta al escalón de 50 pA (sin sello) en soma y sitios
for (const Ri of (process.env.RIS || '164').split(',').map(Number)) for (const modo of ['605', '66']) { let lo = 10, hi = 5000
  for (let it = 0; it < 50; it++) { const m = Math.sqrt(lo * hi), r = Rin(modelo({ Ri, Cm: CmEsc, tau: m }))[0] * 1000; if (r > 605) hi = m; else lo = m }
  const tau = modo === '66' ? 66 : Math.sqrt(lo * hi), M = modelo({ Ri, Cm: CmEsc, tau }), Vs = Rin(M)
  console.log(`\nRi ${Ri} [${modo === '66' ? 'τ_m 66 fijo' : 'Rin 605'}]: Rin ${f(Vs[0] * 1000, 0)} MΩ, τ_m ${f(tau, 0)} ms (Rm ${f(tau / CmEsc, 0)} kΩ·cm²). Estacionario con 1 pA en el soma: ${SIT.map(([n, k]) => `${n} ${f(Vs[k] / Vs[0], 3)}`).join(' · ')}`)
  const es = escalon(M, { I: 50, T: 400, mira: SIT.map(s => s[1]) }), at = (q, t) => es.V[q][es.t.indexOf(t)]
  console.log(`  escalón 50 pA en el soma (sin sello), fracción del valor del SOMA a 400 ms, a 1 · 2 · 5 · 10 · 19 · 50 · 100 · 180 · 400 ms:`)
  SIT.forEach(([n, k], q) => console.log(`   ${n.padEnd(17)} ${[1, 2, 5, 10, 19, 50, 100, 180, 400].map(t => f(at(q, t) / at(0, 400), 3)).join(' · ')}   (mV a 400 ms: ${f(at(q, 400), 1)})`))
  // atenuación de un «disparo» (pulso de corriente de 1 ms) metido en cada sitio, visto en el soma
  for (const [n, k] of SIT.slice(2)) { let V = new Float64Array(N); const dt = 0.02, a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]), rhs = new Float64Array(N); let pk = 0, pz = 0, tpk = 0
    for (let s = 1; s <= 600; s++) { for (let i = 0; i < N; i++) rhs[i] = M.C[i] / dt * V[i]; if (s <= 50) rhs[k] += 100; V = resolver(M, a0, rhs, V); if (V[k] > pz) pz = V[k]; if (V[0] > pk) { pk = V[0]; tpk = s * dt } }
    console.log(`  pulso de 100 pA × 1 ms en ${n}: pico local ${f(pz, 1)} mV, en el soma ${f(pk, 2)} mV (cociente ${f(pk / pz, 3)}; pico del soma a ${f(tpk, 2)} ms)`) } }
// ---- 3) reducción: compartimentos de longitud máx. LMAX en tramos sin ramas → cuántos hacen falta
let cnt = 0; { const c = new Int32Array(N); for (let i = 1; i < N; i++) c[par[i]]++
  for (const LMAX of [5, 10, 20, 40]) { let n = 1, acc = 0; for (let i = 1; i < N; i++) { const rama = c[par[i]] > 1 || par[i] === 0; if (rama) acc = 0; acc += len[i]; const fin = c[i] !== 1; if (acc >= LMAX || fin) { n++; acc = 0 } } console.log(`reducción con tramos ≤ ${LMAX} µm (cortando en cada bifurcación): ≈ ${n} compartimentos`) } }
