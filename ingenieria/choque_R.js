// ingenieria/choque_R.js (ingeniero, 26/11/2026; PLAN-2 P2-27): copia de motor3_cable2.js. Cable PASIVO de la Full 7178 con su morfología (FlyWire v783), árbol REDUCIDO a tramos ≤ LMAX µm. Ingeniero, 23/11/2026.
// Sin canales ni disparos (no simula la neurona): álgebra lineal de un árbol pasivo (Hines + Euler implícito). Ligero (< 1 min) → REMOTO=0.
// Supuestos ⚪: radio mínimo RMIN 0,1 µm; Cm escalada a C total 595 pF; Rm uniforme; Ri por env (164 por defecto); pinchos del soma quitados.
// Sello opcional (SELLO_GOHM): conductancia del electrodo en el soma (hacia 0 mV relativo: aquí solo cuenta como conductancia en paralelo).
'use strict'
const fs = require('fs'), path = require('path'), f = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const RMIN = +(process.env.RMIN || 0.1), LMAX = +(process.env.LMAX || 5), CMS = (process.env.CMS || '1,0.77').split(',').map(Number), RIS = (process.env.RIS || '103,164,266').split(',').map(Number)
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
// LIMPIO=1 (26/11, a petición del técnico y del director): superficie como motor3/reducir.js — cilindros SIN pendiente, área 0 dentro del radio del soma,
//   y FUERA los subárboles de < 50 µm de cable unidos a ≤ 20 µm del soma («artefactos de la malla del soma»: una neurona de insecto es unipolar).
let quitadosL = 0, areaQL = 0
if (process.env.LIMPIO) { area.fill(0); area[0] = 4 * Math.PI * rr[0] ** 2
  for (let i = 1; i < N; i++) { const a = par[i] === 0 ? rr[i] : rr[par[i]], b = rr[i], l = Math.max(len[i], 1e-3), s_ = dcab[i] <= rr[0] ? 0 : Math.PI * (a + b) * l; area[par[i]] += s_ / 2; area[i] += s_ / 2 }
  const fuera = new Uint8Array(N); for (let i = 1; i < N; i++) { if (fuera[par[i]]) { fuera[i] = 1; continue } if (dcab[par[i]] <= 20 && cabN[i] < 50 && !camino.includes(i)) { fuera[i] = 1; quitadosL++ } }
  for (let i = 1; i < N; i++) if (fuera[i]) { areaQL += area[i]; area[i] = 0 } }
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
let Cm = 1   // µF/cm² de la anatomía (se recorre CMS); C total = Cm × superficie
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

// ---- P2-27: subida del soma a un escalón en el soma, SIN sello, para varias R de entrada (se despeja τ_m = Rm·Cm con Rm uniforme)
function traza(M, T) { let V = new Float64Array(M_); const rhs = new Float64Array(M_), tt = [], vv = []; let t = 0, dtp = 0, a0
  while (t < T - 1e-9) { const dt = t < 40 ? 0.05 : 0.5; if (dt !== dtp) { a0 = Float64Array.from(M.C, (c, i) => c / dt + M.gl[i]); dtp = dt }
    for (let i = 0; i < M_; i++) rhs[i] = M.C[i] / dt * V[i]; rhs[0] += 1; V = resolver(M, a0, rhs, V); t += dt; tt.push(t); vv.push(V[0]) } return { tt, vv } }
const en_t = (tr, x) => { for (let i = 0; i < tr.tt.length; i++) if (tr.tt[i] >= x - 1e-9) return tr.vv[i]; return tr.vv[tr.vv.length - 1] }
const cruce = (tr, y) => { for (let i = 1; i < tr.vv.length; i++) if (tr.vv[i] >= y) { const a = tr.vv[i - 1], b = tr.vv[i]; return tr.tt[i - 1] + (tr.tt[i] - tr.tt[i - 1]) * (y - a) / (b - a) } return NaN }
const RS = (process.env.RS || '50,80,120,180,250,400,605').split(',').map(Number), res = []
if (process.env.LIMPIO) console.log(`LIMPIO: subárboles quitados ${quitadosL} (${f(areaQL, 0)} µm²); superficie ${f(areaTot, 0)} µm²`)
{ let a20 = 0, a20n = 0; for (let i = 0; i < N; i++) if (dcab[i] <= 20) { a20 += area[i]; a20n++ } console.log(`área a ≤ 20 µm por el cable: ${f(a20, 0)} µm² en ${a20n} puntos; soma ${f(area[0], 1)} µm² (radio ${f(rr[0], 2)}); hijos directos del soma ${hijosN[0].length}`) }
for (const Ri of RIS) { const rmin = estac(modelo(Ri, 0.05))[0] * 1000, rinf = estac(modelo(Ri, 1e5))[0] * 1000; console.log(`Ri ${Ri}: R con τ_m 0,05 ms (Rm→0, solo el cable) ${f(rmin, 0)} MΩ · con τ_m 100 s ${f(rinf, 0)} MΩ (por Cm actual)`) }
for (const cm of CMS) { Cm = cm; for (const Ri of RIS) {
  console.log(`\n== Cm ${cm} µF/cm² (C total ${f(cm * areaTot * 1e-2, 0)} pF) · Ri ${Ri} Ω·cm · columnas: R | τ_m | Rm kΩ·cm² | fracción del salto a 30/50/100 ms (3C 0,73/0,83/0,91) | t63 / t90 ms (Salman mediana 5,6 / 28)`)
  for (const Rin of RS) { let lo = 0.5, hi = 5000; for (let it = 0; it < 50; it++) { const m = Math.sqrt(lo * hi), r = estac(modelo(Ri, m))[0] * 1000; if (r > Rin) hi = m; else lo = m }
    const tau = Math.sqrt(lo * hi), M = modelo(Ri, tau), Vdc = estac(M)[0], rin = Vdc * 1000
    if (Math.abs(rin - Rin) / Rin > 0.02) { console.log(`${Rin} MΩ: inalcanzable (Rin máx/mín con este árbol ${f(rin, 0)})`); res.push({ cm, Ri, Rin, inalcanzable: rin }); continue }
    const tr = traza(M, Math.max(400, 12 * tau)), fr = [30, 50, 100].map(x => en_t(tr, x) / Vdc), t63 = cruce(tr, 0.632 * Vdc), t90 = cruce(tr, 0.9 * Vdc)
    const Vs = estac(M), dc = Object.fromEntries(SITD.map(([nm], j) => [nm, Vs[sit[j]] / Vs[0]]))   // V del sitio / V del soma en continua (corriente en el soma)
    res.push({ cm, Ri, Rin, tau_m: tau, Rm: tau / cm, f30: fr[0], f50: fr[1], f100: fr[2], t63, t90, dc })
    if (process.env.DC) console.log('   DC sitio/soma: ' + SITD.map(([nm]) => `${nm} ${f(dc[nm], 2)}`).join(' · '))
    if (process.env.PULSO) for (const j of [1, 2, 3]) for (const ms_ of [0.5, 1]) { const pu = pulso(M, sit[j], 100, ms_); console.log(`   «disparo» ${ms_} ms en ${SITD[j][0]}: pico local ${f(pu.pz, 1)} mV → soma ${f(pu.pk, 2)} mV (×${f(pu.pk / pu.pz, 3)})`) }
    console.log(`${String(Rin).padStart(4)} | ${f(tau, 1).padStart(6)} | ${f(tau / cm, 1).padStart(6)} | ${fr.map(x => f(x, 2)).join(' / ')} | ${f(t63, 1)} / ${f(t90, 1)}`) } } }
fs.writeFileSync(path.join(__dirname, '..', 'banco', 'resultados', `choqueR_${process.env.CORRIDA || Date.now()}.json`), JSON.stringify({ script: 'ingenieria/choque_R.js', superficie_um2: areaTot, compartimentos: M_, RMIN, res }, null, 1))
