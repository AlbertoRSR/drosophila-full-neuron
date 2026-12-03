// ingenieria/ruido_d17.js — ¿está bien escalado el ruido de D6 cuando se usa en D17 y en D13? Ingeniero, 23/11/2026 (PLAN §14.24). NO simula la neurona:
// linealiza la célula alrededor de su estado estacionario (compuertas en equilibrio: conductancia de pendiente cuasi-estática de cada compartimento) y
// calcula la desviación típica del voltaje del SOMA para un ruido OU de corriente (σ, τ) con la integral espectral ∫|Z(f)|²·S(f) df. Ligero → REMOTO=0.
// Uso: MOTOR=2|3 node ingenieria/ruido_d17.js   (bases del final: motor2 B2; motor3 B2-m3)
'use strict'
const path = require('path'), E = path.join(__dirname, '..'), M3 = process.env.MOTOR === '3'
if (M3) { const F3 = require(path.join(E, 'motor3', 'full3.js')); require.cache[require.resolve(path.join(E, 'motor2', 'full2.js'))] = { id: 'f', filename: path.join(E, 'motor2', 'full2.js'), loaded: true, exports: F3 } }
const L = require(path.join(E, 'banco', 'f2', 'f2lib.js')), F = L.F2, f = (x, d = 3) => (Number.isFinite(x) ? x.toFixed(d) : String(x))
const combo = { h: 'Ping', ka: 3.5, P: 0, tau: 3580, s: 'TEH1' }, dens = M3 ? { gNa: 50, gKdr: 0.1, A: 3 } : { gNa: 256, gKdr: 0.1, A: 3 }
const TAU = 60, SIG = 10.5   // ruido OU de D6 en el cribado (≈ 10–11 pA, τ 60 ms)
const c3 = L.celula3C(combo, dens, 50, [], 'estacionario'); if (c3.imposible) { console.log('IMPOSIBLE', c3.imposible); process.exit(0) }
const P3C = c3.P, PSeki = L.celulaSeki(c3), Rs = c3.Rsello
console.log(`MOTOR ${M3 ? 3 : 2} · ${JSON.stringify(combo)} · ${JSON.stringify(dens)} · sello ${f(Rs / 1000, 2)} GΩ`)
// estado estacionario con el soma en v (resto libre) y la corriente que la célula pide en el soma
function estado(P, v) { const M = F.compilarModelo(P), n = new F.Neurona(M, { dt: 0.05 }), fij = new Float64Array(M.nc).fill(NaN); fij[0] = v
  const V = n.estacionario(null, null, fij), dp = n.depEq(V); return { M, n, V, dp, I: L.Ipara(P, v) } }
// raíz estable de I_cel(v) = I_electrodo(v) cerca de v0
function raiz(P, Iel, v0) { const g = v => L.Ipara(P, v) - Iel(v); let best = null
  for (let v = v0 - 15; v < v0 + 15; v += 0.25) { const a = g(v), b = g(v + 0.25); if (a < 0 && b >= 0) { let lo = v, hi = v + 0.25; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m } const r = (lo + hi) / 2; if (!best || Math.abs(r - v0) < Math.abs(best - v0)) best = r } }
  return best }
// linealización: G_k (nS) = fuga + Σ dI_canal/dV (cuasi-estática) [+ sello en el soma]; acoplamientos y C; Z(f) por eliminación en el árbol (complejos)
function linear(st, gSello, pasivo = false) { const { M, n, V, dp } = st, nc = M.nc, G = new Float64Array(nc)
  for (let k = 0; k < nc; k++) { let d = 0; if (!pasivo) for (const I of M.inst) if (I.k === k) d += (n.corrienteEq(I, V[k] + 1e-4, dp) - n.corrienteEq(I, V[k] - 1e-4, dp)) / 2e-4; G[k] = M.gL[k] + d }
  G[0] += gSello
  const par = M.par || Int32Array.from({ length: nc }, (_, i) => i - 1), gax = M.gax || Float64Array.from({ length: nc }, (_, i) => (i ? M.gu[i - 1] : 0))
  return { nc, G, C: M.C, par, gax, w: M.wSin || Float64Array.from({ length: nc }, (_, i) => (i === M.kSin ? 1 : 0)) } }
function Zsoma(Lm, fz, iny) { const { nc, G, C, par, gax } = Lm, w = 2 * Math.PI * fz / 1000   // rad/ms; Y = G + jωC (nS)
  const dr = new Float64Array(nc), di = new Float64Array(nc), br = new Float64Array(nc), bi = new Float64Array(nc)
  for (let k = 0; k < nc; k++) { dr[k] = G[k]; di[k] = w * C[k]; br[k] = iny[k] }
  for (let i = 1; i < nc; i++) { dr[i] += gax[i]; dr[par[i]] += gax[i] }
  // eliminación de hojas a raíz con fuera de la diagonal −g (real)
  for (let i = nc - 1; i >= 1; i--) { const p = par[i], o = -gax[i], den = dr[i] * dr[i] + di[i] * di[i], mr = o * dr[i] / den, mi = -o * di[i] / den
    dr[p] -= mr * o; di[p] -= mi * o; const tr = mr * br[i] - mi * bi[i], ti = mr * bi[i] + mi * br[i]; br[p] -= tr; bi[p] -= ti }
  const den = dr[0] * dr[0] + di[0] * di[0]; return [(br[0] * dr[0] + bi[0] * di[0]) / den, (bi[0] * dr[0] - br[0] * di[0]) / den] }   // GΩ = mV/pA
function sdV(Lm, iny, sig = SIG, tau = TAU) { let s = 0; const fs = []; for (let e = -3; e <= 3.7; e += 0.01) fs.push(10 ** e)
  for (let q = 0; q + 1 < fs.length; q++) { const fz = Math.sqrt(fs[q] * fs[q + 1]), df = fs[q + 1] - fs[q], [zr, zi] = Zsoma(Lm, fz, iny), S = 4 * sig * sig * (tau / 1000) / (1 + (2 * Math.PI * fz * tau / 1000) ** 2); s += (zr * zr + zi * zi) * S * df }
  return Math.sqrt(s) }   // mV (Z en GΩ·1000? Z sale en mV/pA porque G en nS: 1/nS = GΩ = mV/pA)
const CASOS = [
  ['D6  meseta 3C (50 pA, sello)', P3C, v => 50 + 1000 * (0 - v) / Rs, -24, 1000 / Rs],
  ['D13 antes del escalón (sello)', P3C, v => 1000 * (0 - v) / Rs, -45.3, 1000 / Rs],
  ['D17 reposo sin sello', P3C, v => 0, -62, 0]]
const res = {}
for (const [nom, P, Iel, v0, gs] of CASOS) { const v = raiz(P, Iel, v0); if (v === null) { console.log(nom, ': sin equilibrio estable cerca de', v0); continue }
  const st = estado(P, v), Lm = linear(st, gs), Lp = linear(st, gs, true), nc = Lm.nc, eS = Float64Array.from({ length: nc }, (_, i) => (i === 0 ? 1 : 0)), eR = Lm.w
  const z0 = Zsoma(Lm, 0, eS)[0], sS = sdV(Lm, eS), sR = sdV(Lm, eR), sSp = sdV(Lp, eS), sRp = sdV(Lp, eR)
  res[nom.slice(0, 3)] = { sS, sR }
  console.log(`${nom.padEnd(32)} V ${f(v, 2)} · Rin(cuasi-estática) ${f(z0 * 1000, 0)} MΩ · sd del soma con σ ${SIG} pA, τ ${TAU} ms: ruido en el SOMA ${f(sS, 2)} mV | en las RAMAS ${f(sR, 2)} mV · (solo pasivo: ${f(sSp, 2)} | ${f(sRp, 2)})`) }
if (res.D6 && res.D17) console.log(`\ncocientes D17/D6: ruido en el soma ${f(res.D17.sS / res.D6.sS, 2)} · en las ramas ${f(res.D17.sR / res.D6.sR, 2)}`)
if (res.D6 && res.D13) console.log(`cocientes D13/D6 (real: 1,21/1,71 = 0,71; con la lectura antigua 1,21/1,87 = 0,65): ruido en el soma ${f(res.D13.sS / res.D6.sS, 2)} · en las ramas ${f(res.D13.sR / res.D6.sR, 2)}`)
