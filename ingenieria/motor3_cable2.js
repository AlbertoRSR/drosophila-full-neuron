// ingenieria/motor3_cable2.js — cable PASIVO de la Full 7178 con su morfología (FlyWire v783), árbol REDUCIDO a tramos ≤ LMAX µm. Ingeniero, 23/11/2026.
// Sin canales ni disparos (no simula la neurona): álgebra lineal de un árbol pasivo (Hines + Euler implícito). Ligero (< 1 min) → REMOTO=0.
// Supuestos ⚪: radio mínimo RMIN 0,1 µm; Cm escalada a C total 595 pF; Rm uniforme; Ri por env (164 por defecto); pinchos del soma quitados.
// Sello opcional (SELLO_GOHM): conductancia del electrodo en el soma (hacia 0 mV relativo: aquí solo cuenta como conductancia en paralelo).
'use strict'
const fs = require('fs'), path = require('path'), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const RMIN = +(process.env.RMIN || 0.1), LMAX = +(process.env.LMAX || 5), CTOT = 595, RIS = (process.env.RIS || '103,164,266').split(',').map(Number)
const L = fs.readFileSync(path.join(__dirname, 'geometria', '720575940609282825.swc'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.trim().split(/\s+/).map(Number))
const idOf = new Map(); L.forEach((r, k) => idOf.set(r[0], k)); const n0 = L.length
const X = L.map(r => r[2] / 1000), Y = L.map(r => r[3] / 1000), Z = L.map(r => r[4] / 1000), R = L.map(r => r[5] / 1000), P = L.map(r => (r[6] < 0 ? -1 : idOf.get(r[6])))
const raiz = P.findIndex(p => p < 0), hijos = Array.from({ length: n0 }, () => []); for (let k = 0; k < n0; k++) if (P[k] >= 0) hijos[P[k]].push(k)
const dist = k => Math.hypot(X[k] - X[P[k]], Y[k] - Y[P[k]], Z[k] - Z[P[k]])
const ord = []; { const st = [raiz]; while (st.length) { const k = st.pop(); ord.push(k); for (const h of hijos[k]) st.push(h) } }
const cab = new Float64Array(n0); for (let q = ord.length - 1; q >= 1; q--) { const k = ord[q]; cab[k] += dist(k); cab[P[k]] += cab[k] }
const tronco = hijos[raiz].slice().sort((a, b) => cab[b] - cab[a])[0]
// preorden del árbol limpio
const keep = [raiz]; { const st = [tronco]; while (st.length) { const k = st.pop(); keep.push(k); for (const h of hijos[k]) st.push(h) } }
const nv = new Int32Array(n0).fill(-1); keep.forEach((k, i) => nv[k] = i); const N = keep.length
const par = new Int32Array(N), len = new Float64Array(N), rr = new Float64Array(N)
const RFAC = +(process.env.RFAC || 1)   // ⚪ sensibilidad: radios multiplicados por RFAC más allá de 70 µm del soma (¿radios de FlyWire sobreestimados en neuritas finas?)
for (let i = 0; i < N; i++) { const k = keep[i]; par[i] = i ? nv[P[k]] : -1; len[i] = i ? dist(k) : 0; rr[i] = i ? Math.max(RMIN, R[k]) : R[raiz] }
{ const dd = new Float64Array(N); for (let i = 1; i < N; i++) { dd[i] = dd[par[i]] + len[i]; if (dd[i] > 70) rr[i] *= RFAC } }
const dcab = new Float64Array(N); for (let i = 1; i < N; i++) dcab[i] = dcab[par[i]] + len[i]
const nh = new Int32Array(N); for (let i = 1; i < N; i++) nh[par[i]]++
const cabN = new Float64Array(N); for (let i = N - 1; i >= 1; i--) { cabN[i] += len[i]; cabN[par[i]] += cabN[i] }
const hijosN = Array.from({ length: N }, () => []); for (let i = 1; i < N; i++) hijosN[par[i]].push(i)
const camino = [0]; { let k = 0; while (hijosN[k].length) { k = hijosN[k].slice().sort((a, b) => cabN[b] - cabN[a])[0]; camino.push(k) } }
const en = d => camino.reduce((b, k) => (Math.abs(dcab[k] - d) < Math.abs(dcab[b] - d) ? k : b), 0)
const SITD = [['soma', 0], ['20 µm', 20], ['66 µm (1.ª bif.)', 66.4], ['100 µm', 100], ['150 µm', 150], ['200 µm', 200], ['250 µm', 250]]
const sitioOrig = SITD.map(([n, d]) => (d ? en(d) : 0)), esSitio = new Uint8Array(N); sitioOrig.forEach(k => esSitio[k] = 1)
// tramo (par→i): R axial ∫dl/(π r1 r2) [µm⁻¹] y superficie lateral; mitad de superficie a cada extremo
const intA = new Float64Array(N), area = new Float64Array(N); area[0] = 4 * Math.PI * rr[0] ** 2
for (let i = 1; i < N; i++) { const a = par[i] === 0 ? rr[i] : rr[par[i]], b = rr[i], l = Math.max(len[i], 1e-3); intA[i] = l / (Math.PI * a * b); const s = Math.PI * (a + b) * Math.hypot(l, a - b); area[par[i]] += s / 2; area[i] += s / 2 }
const areaTot = area.reduce((a, b) => a + b, 0)
// ---- REDUCCIÓN: se funde i con su padre si el padre tiene un solo hijo, no es el soma ni un sitio, y el compartimento del padre mide < LMAX
const comp = new Int32Array(N), clen = [0], cpar = [-1], cint = [0], carea = [area[0]], cdist = [0]
for (let i = 1; i < N; i++) { const p = par[i], cp = comp[p]
  if (p !== 0 && nh[p] === 1 && !esSitio[i] && !esSitio[p] && clen[cp] + len[i] <= LMAX && cp !== 0) { comp[i] = cp; clen[cp] += len[i]; carea[cp] += area[i]; cint[cp] += 0; // la R del tramo se reparte: se suma a la del compartimento (en serie, al principio)
    cint[cp] += intA[i] }
  else { const c = clen.length; comp[i] = c; clen.push(len[i]); cpar.push(cp); cint.push(intA[i]); carea.push(area[i]); cdist.push(dcab[i]) } }
const M_ = clen.length, cp = Int32Array.from(cpar), ci = Float64Array.from(cint), ca = Float64Array.from(carea), sit = sitioOrig.map(k => comp[k])
console.log(`árbol: ${N} puntos → ${M_} compartimentos (tramos ≤ ${LMAX} µm, cortando en bifurcaciones); cable ${f(cabN[0], 0)} µm; superficie ${f(areaTot, 0)} µm²; RMIN ${RMIN}`)
console.log(`radios en el camino principal a 20/66/100/150/200/250 µm: ${[20, 66.4, 100, 150, 200, 250].map(d => f(rr[en(d)], 2)).join(' / ')}; sinapsis de entrada: mediana 204 µm (geometria-7178 §3)`)
const Cm = CTOT / (areaTot * 1e-2)
function modelo(Ri, tau, gSello = 0) { const g = new Float64Array(M_), C = new Float64Array(M_), gl = new Float64Array(M_)
  for (let i = 0; i < M_; i++) { C[i] = Cm * ca[i] * 1e-2; gl[i] = C[i] / tau; if (i) g[i] = 1000 / (Ri * ci[i] * 1e-2) } gl[0] += gSello; return { g, C, gl, Ri, tau } }
function resolver(M, a0, rhs, out) { const d = Float64Array.from(a0), b = Float64Array.from(rhs)
  for (let i = 1; i < M_; i++) { d[i] += M.g[i]; d[cp[i]] += M.g[i] }
  for (let i = M_ - 1; i >= 1; i--) { const p = cp[i], m = M.g[i] / d[i]; d[p] -= m * M.g[i]; b[p] += m * b[i] }
  out[0] = b[0] / d[0]; for (let i = 1; i < M_; i++) out[i] = (b[i] + M.g[i] * out[cp[i]]) / d[i]; return out }
const estac = (M, k = 0) => { const r = new Float64Array(M_); r[k] = 1; return resolver(M, M.gl, r, new Float64Array(M_)) }   // GΩ
function escalon(M, I, k, marcas) { let V = new Float64Array(M_); const rhs = new Float64Array(M_), out = sit.map(() => []); let t = 0, dtp = 0, a0, q = 0
  const T = marcas[marcas.length - 1]
  while (t < T - 1e-9) { const dt = t < 20 ? 0.05 : 0.5; if (dt !== dtp) { a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]); dtp = dt }
    for (let i = 0; i < M_; i++) rhs[i] = M.C[i] / dt * V[i]; rhs[k] += I; V = resolver(M, a0, rhs, V); t += dt
    while (q < marcas.length && t >= marcas[q] - 1e-9) { sit.forEach((s, j) => out[j].push(V[s])); q++ } } return out }
function pulso(M, k, I = 100, ms = 1) { let V = new Float64Array(M_); const dt = 0.02, a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]), rhs = new Float64Array(M_); let pk = 0, pz = 0, tk = 0, tz = 0, w = []
  for (let s = 1; s <= 750; s++) { for (let i = 0; i < M_; i++) rhs[i] = M.C[i] / dt * V[i]; if (s * dt <= ms) rhs[k] += I; V = resolver(M, a0, rhs, V); w.push(V[0]); if (V[k] > pz) { pz = V[k]; tz = s * dt } if (V[0] > pk) { pk = V[0]; tk = s * dt } }
  const h = pk / 2, a = w.findIndex(v => v >= h), b = w.findIndex((v, i) => i > a && v < h); return { pz, pk, tk, anch: (b - a) * dt } }
const MARC = [1, 2, 5, 10, 19, 30, 50, 100, 180, 400]
const Rax = (Ri, kOrig) => { let s = 0, k = kOrig; while (k > 0) { s += Ri * intA[k] * 1e-2; k = par[k] } return s }
for (const Ri of RIS) {
  console.log(`\n================ Ri ${Ri} Ω·cm · R axial soma→ ${SITD.slice(1).map(([n], j) => `${n} ${f(Rax(Ri, sitioOrig[j + 1]), 0)}`).join(' · ')} MΩ`)
  // τ_m 66 (Rm uniforme) y τ_m que da Rin 605
  let lo = 10, hi = 5000; for (let it = 0; it < 45; it++) { const m = Math.sqrt(lo * hi), r = estac(modelo(Ri, m))[0] * 1000; if (r > 605) hi = m; else lo = m }
  for (const [et, tau] of [['τ_m 66 ms', 66], ['Rin 605 MΩ', Math.sqrt(lo * hi)]]) { const M = modelo(Ri, tau), Vs = estac(M)
    console.log(`-- ${et}: τ_m ${f(tau, 0)} ms (Rm ${f(tau / Cm, 0)} kΩ·cm², Cm ${f(Cm, 3)}) · Rin soma ${f(Vs[0] * 1000, 0)} MΩ · DC soma→sitio ${sit.map((s, j) => `${SITD[j][0]} ${f(Vs[s] / Vs[0], 3)}`).join(' · ')}`)
    const es = escalon(M, 50, 0, MARC), fin = es[0][MARC.length - 1]
    console.log(`   escalón 50 pA en el SOMA, fracción del valor del soma a 400 ms; columnas ${MARC.join(' · ')} ms:`)
    SITD.forEach(([n], j) => console.log(`     ${n.padEnd(17)} ${es[j].map(v => f(v / fin, 3)).join(' · ')}   (${f(es[j][MARC.length - 1], 1)} mV a 400 ms)`))
    for (let j = 2; j < SITD.length; j++) { const p = pulso(M, sit[j]); console.log(`   «disparo» (100 pA × 1 ms) en ${SITD[j][0]}: pico local ${f(p.pz, 1)} mV → soma ${f(p.pk, 2)} mV (×${f(p.pk / p.pz, 3)}), pico del soma a ${f(p.tk, 2)} ms, anchura en el soma ${f(p.anch, 2)} ms`) } } }
// carga que ve un sitio: conductancia de entrada local (1/Rin local) y su τ local aproximada
{ const M = modelo(164, 66); for (let j = 0; j < SITD.length; j++) { const V = estac(M, sit[j]); console.log(`Rin LOCAL (Ri 164, τ 66) en ${SITD[j][0]}: ${f(V[sit[j]] * 1000, 0)} MΩ`) } }
