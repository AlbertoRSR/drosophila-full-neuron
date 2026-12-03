// revision-externa-3/02-juez-matematico-recalculo.js — juez matemático, 3.ª revisión externa (04/12/2026).
// Solo lectura. NO simula: lee los JSON en bruto de la Fase 3 y recalcula con código PROPIO (sin require de banco/):
//   (1) bloque B (3C fiel): R1–R8 por condición, exceso, diferencia emparejada y su IC con otro generador de azar;
//   (2) sensibilidad del veredicto B a las σ (σ de lectura frente a σ «entre células» ⚪) y a quitar rasgos;
//   (3) bloque A: pico por célula y semilla (Hanning 150 ms), A2-m, A2-g con IC bootstrap, P(cociente < 1), tamaño de la ráfaga;
//   (4) potencia de la regla de Wilson con 20 semillas.
// Uso: nice -n 15 timeout 60 node revision-externa-3/02-juez-matematico-recalculo.js
'use strict'
const fs = require('fs'), path = require('path')
const E = path.join(__dirname, '..'), RES = path.join(E, 'banco', 'resultados')
const CAND = { final: 'f2r_0_g45', alt: 'f2k_g45_k16' }
const SEM = Array.from({ length: 20 }, (_, i) => 101 + i)
const mean = a => a.reduce((s, x) => s + x, 0) / a.length
const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)) }
const q = (a, p) => { const o = [...a].sort((x, y) => x - y); return o[Math.min(o.length - 1, Math.max(0, Math.floor(p * o.length)))] }
// generador propio (mulberry32), distinto del Park-Miller del equipo
const rng = (s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 })(20261204)
const NB = 5000
const f3 = x => (+x).toFixed(3)

// ───────────── (1) Bloque B ─────────────
const COND = [['corriente', 100], ['corriente', 125], ['sello', 100], ['sello', 125]]
function leeB(c, manera, I) {
  const re = new RegExp(`^f2c_bfiel_${c}_${manera}_i${I}_dur3_comprobar_.*RUIDO_BFIELttx45.*\\.json$`)
  const fsel = fs.readdirSync(RES).filter(f => re.test(f)), m = {}
  for (const f of fsel) for (const s of JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8')).semillas) {
    const k = s.semilla ?? s.seed; if (m[k]) throw new Error('semilla repetida ' + k + ' ' + f); m[k] = s }
  return { archivos: fsel.length, m }
}
const DUR = 3
function porSemilla(s) {
  const t = s.tiempos.filter(x => x >= 0 && x < DUR).sort((a, b) => a - b)
  return { n: t.length, primer: t.length ? t[0] : DUR, tras: t.filter(x => x > DUR / 2).length, ultimo: t.length ? t[t.length - 1] : NaN,
    segunda: t.filter(x => x >= DUR / 2).length, antes: s.D2_disp_antes, v0: s.D1_v_antes, alt: s.D14_altura_soma, mes: s.D3_meseta }
}
// σ de lectura (las del equipo, banco/m3/tolerancias.json) y σ «entre células» ⚪ (mías, para la sensibilidad)
const SIG_LECTURA = { R2: 0.5, R3: 0.003, R6: 2.0, R8: 0.4 }
const SIG_CELULAS = { R2: 0.5, R3: 0.03, R6: 4.4, R8: 3.0 }   // R6: DE de la altura entre las 3 Full de Salman que disparan; R8, R3: ⚪
function zVal(xs, real, sdat) { const v = xs.filter(Number.isFinite), m = mean(v), sm = sd(v) / Math.sqrt(v.length); return (m - real) / Math.sqrt(sdat ** 2 + sm ** 2) }
function zProp(k, n, p0) { return Math.min(0, (k / n - p0) / Math.sqrt(p0 * (1 - p0) / n)) }
const exc = z => Math.max(0, Math.abs(z) - 2)
function rasgos(X, SIG, quitar = []) {
  const n = X.length, z = {}
  z.R1 = zProp(X.filter(x => !(x.antes > 0)).length, n, 0.95)
  z.R2 = zVal(X.map(x => x.v0), -45.3, SIG.R2)
  z.R3 = zVal(X.map(x => x.primer), 0.0845, SIG.R3)
  z.R4 = zVal(X.map(x => x.n), 8, Math.sqrt(8))
  z.R5 = zVal(X.map(x => x.tras), 2, Math.sqrt(2))
  z.R6 = zVal(X.map(x => x.alt), 29.1, SIG.R6)
  z.R7 = zProp(X.filter(x => x.n > 0 && x.ultimo >= 0.75 * DUR && x.segunda >= 2).length, n, 0.5)
  z.R8 = zVal(X.map(x => x.mes), -23.6, SIG.R8)
  let e = 0; for (const k in z) if (!quitar.includes(k)) e += exc(z[k])
  return { z, e }
}
const datosB = {}
for (const [nom, c] of Object.entries(CAND)) datosB[nom] = COND.map(([m, I]) => { const r = leeB(c, m, I); return { m, I, archivos: r.archivos, X: Object.fromEntries(SEM.map(k => [k, porSemilla(r.m[k])])) } })
const exB = (nom, ks, SIG, quitar) => mean(datosB[nom].map(d => rasgos(ks.map(k => d.X[k]), SIG, quitar).e))
function emparejado(fA, fB) {
  const th = fA(SEM) - fB(SEM), bs = []
  for (let b = 0; b < NB; b++) { const ks = SEM.map(() => SEM[Math.floor(rng() * SEM.length)]); bs.push(fA(ks) - fB(ks)) }
  const lo = q(bs, 0.025), hi = q(bs, 0.975)
  return { th, perc: [lo, hi], basico: [2 * th - hi, 2 * th - lo], Pmayor0: bs.filter(x => x > 0).length / NB }
}
console.log('=== (1) BLOQUE B, recalculado desde los f2c en bruto (16 archivos por candidato) ===')
for (const nom of ['final', 'alt']) {
  console.log(`\n${nom} (${CAND[nom]}): archivos por condición ${datosB[nom].map(d => d.archivos).join('/')}`)
  for (const d of datosB[nom]) { const r = rasgos(SEM.map(k => d.X[k]), SIG_LECTURA)
    console.log(`  ${d.m} ${d.I} pA: exceso ${f3(r.e)} · ` + Object.entries(r.z).map(([k, v]) => `${k} ${v.toFixed(2)}`).join(' · ')) }
  console.log(`  exceso_B medio = ${f3(exB(nom, SEM, SIG_LECTURA, []))}`)
}
const rB = emparejado(ks => exB('alt', ks, SIG_LECTURA, []), ks => exB('final', ks, SIG_LECTURA, []))
console.log(`\nB emparejado (alt − final), ${NB} remuestreos, azar propio: ${f3(rB.th)} · percentil [${rB.perc.map(f3).join(', ')}] · básico [${rB.basico.map(f3).join(', ')}] · P(>0) ${rB.Pmayor0}`)
// contribución de cada rasgo a la diferencia (media de las 4 condiciones)
const contrib = {}
for (const k of ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8']) contrib[k] = mean(datosB.alt.map(d => exc(rasgos(SEM.map(s => d.X[s]), SIG_LECTURA).z[k]))) - mean(datosB.final.map(d => exc(rasgos(SEM.map(s => d.X[s]), SIG_LECTURA).z[k])))
console.log('Contribución de cada rasgo a la diferencia (alt − final): ' + Object.entries(contrib).map(([k, v]) => `${k} ${v.toFixed(2)}`).join(' · '))
console.log('Peso de cada rasgo en el exceso del FINAL: ' + ['R1', 'R4', 'R5', 'R6', 'R8'].map(k => `${k} ${mean(datosB.final.map(d => exc(rasgos(SEM.map(s => d.X[s]), SIG_LECTURA).z[k]))).toFixed(1)}`).join(' · '))

console.log('\n=== (2) SENSIBILIDAD del veredicto B ===')
const escen = [['σ de lectura (las del equipo)', SIG_LECTURA, []], ['σ «entre células» ⚪ (R3 0,03 s, R6 4,4 mV, R8 3 mV)', SIG_CELULAS, []],
  ['lectura, sin R8', SIG_LECTURA, ['R8']], ['lectura, sin R8 ni R4', SIG_LECTURA, ['R8', 'R4']], ['lectura, solo R1, R6, R8 (los «fallos de fondo»)', SIG_LECTURA, ['R2', 'R3', 'R4', 'R5', 'R7']]]
for (const [t, S, qq] of escen) { const r = emparejado(ks => exB('alt', ks, S, qq), ks => exB('final', ks, S, qq))
  console.log(`  ${t}: alt ${f3(exB('alt', SEM, S, qq))} · final ${f3(exB('final', SEM, S, qq))} · dif ${f3(r.th)} básico [${r.basico.map(f3).join(', ')}]`) }
// semilla a semilla: ¿en cuántas semillas falla menos el final? (distancia de cada semilla: suma de |x−real|/σ en R4, R5, R6, R8, condición por condición)
let gana = 0, tot = 0
for (let i = 0; i < 4; i++) for (const k of SEM) { const a = datosB.alt[i].X[k], f = datosB.final[i].X[k]
  const dist = x => Math.abs(x.n - 8) / Math.sqrt(8) + Math.abs(x.tras - 2) / Math.sqrt(2) + Math.abs(x.alt - 29.1) / 4.4 + Math.abs(x.mes + 23.6) / 3
  tot++; if (dist(f) < dist(a)) gana++ }
console.log(`  semilla×condición en que el final está más cerca (R4, R5, R6, R8 con σ entre células): ${gana} de ${tot}`)

// ───────────── (3) Bloque A ─────────────
console.log('\n=== (3) BLOQUE A, recalculado desde los integrar_*.json en bruto ===')
function hanningPico(ts, t0) { // pico de la tasa Hanning 150 ms en 0–1000 ms del olor, cada 1 ms
  const r = ts.map(t => t - t0).filter(t => t > -80 && t < 1080); let best = 0
  for (let t = 0; t <= 1000; t++) { let v = 0; for (const s of r) { const d = s - t; if (d > -75 && d < 75) v += 0.5 * (1 + Math.cos(Math.PI * d / 75)) } v = v / 75 * 1000; if (v > best) best = v }
  return best }
function curvaSuma(ts, t0, acc) { const r = ts.map(t => t - t0).filter(t => t > -80 && t < 1080)
  for (let t = 0; t <= 1000; t++) { let v = 0; for (const s of r) { const d = s - t; if (d > -75 && d < 75) v += 0.5 * (1 + Math.cos(Math.PI * d / 75)) } acc[t] += v / 75 * 1000 } }
const CEL = [7178, 58146, 110077, 115447]
const datosA = {}
for (const [nom, c] of Object.entries(CAND)) {
  const re = new RegExp(`^integrar_${c}_o1000_s(\\d+)_comprobar_.*\\.json$`), porS = {}
  for (const f of fs.readdirSync(RES)) { const mm = f.match(re); if (!mm || !SEM.includes(+mm[1])) continue
    if (porS[+mm[1]]) throw new Error('dos corridas para la semilla ' + mm[1]); const j = JSON.parse(fs.readFileSync(path.join(RES, f), 'utf8'))
    const cel = {}; for (const x of j.full.filter(x => String(x.tipo).replace(/"/g, '') === 'lLN2F_b')) {
      const curva = new Float64Array(1001); curvaSuma(x.ts, j.t_olor_ms, curva)
      cel[x.idx] = { pico: Math.max(...curva), curva, nOlor: x.ts.filter(t => t >= j.t_olor_ms && t < j.t_olor_ms + 1000).length, n300: x.ts.filter(t => t >= j.t_olor_ms && t < j.t_olor_ms + 300).length,
        reposo: x.ts.filter(t => t > 500 && t <= 2000).length / 1.5 } }
    porS[+mm[1]] = cel }
  datosA[nom] = porS
}
function picoMedia(nom, ks, cels) { const acc = new Float64Array(1001); let n = 0
  for (const k of ks) for (const c of cels) { const cv = datosA[nom][k][c].curva; for (let t = 0; t <= 1000; t++) acc[t] += cv[t]; n++ }
  let m = 0; for (let t = 0; t <= 1000; t++) if (acc[t] / n > m) m = acc[t] / n; return m }
const cociente = (nom, ks) => picoMedia(nom, ks, [115447]) / picoMedia(nom, ks, [7178, 58146, 110077])
for (const nom of ['final', 'alt']) {
  const D = datosA[nom]
  console.log(`\n${nom} (${CAND[nom]}), ${Object.keys(D).length} semillas`)
  for (const c of CEL) { const ps = SEM.map(k => D[k][c].pico), ns = SEM.map(k => D[k][c].nOlor), n3 = SEM.map(k => D[k][c].n300)
    console.log(`  ${c}: pico medio por semilla ${mean(ps).toFixed(1)} (DE ${sd(ps).toFixed(1)}) · disparos en 1 s de olor: media ${mean(ns).toFixed(2)}, DE ${sd(ns).toFixed(2)}, mín ${Math.min(...ns)}, máx ${Math.max(...ns)} · en 0–300 ms: ${mean(n3).toFixed(2)} · reposo>1 Hz en ${SEM.filter(k => D[k][c].reposo > 1).length}`) }
  console.log(`  A2-m (pico de la curva media, 4 × 20): ${picoMedia(nom, SEM, CEL).toFixed(2)} Hz · pico por semilla DE ${sd(SEM.map(k => picoMedia(nom, [k], CEL))).toFixed(2)}`)
  const r0 = cociente(nom, SEM), bs = []; for (let b = 0; b < NB; b++) { const ks = SEM.map(() => SEM[Math.floor(rng() * SEM.length)]); bs.push(cociente(nom, ks)) }
  console.log(`  A2-g cociente ${f3(r0)} · bootstrap percentil 95 % [${f3(q(bs, 0.025))}, ${f3(q(bs, 0.975))}] · P(cociente ≥ 1) ${(bs.filter(x => x >= 1).length / NB).toFixed(3)} · P(≤ 0,9) ${(bs.filter(x => x <= 0.9).length / NB).toFixed(3)}`)
  // emparejado por semilla: disparos de la 115447 frente a la media de las otras 3
  const dif = SEM.map(k => D[k][115447].nOlor - mean([7178, 58146, 110077].map(c => D[k][c].nOlor)))
  console.log(`  disparos 115447 − media otras 3 (por semilla): media ${dif.reduce((s, x) => s + x, 0) / 20 > 0 ? '+' : ''}${mean(dif).toFixed(2)} · DE ${sd(dif).toFixed(2)} · IC t 95 % [${(mean(dif) - 2.093 * sd(dif) / Math.sqrt(20)).toFixed(2)}, ${(mean(dif) + 2.093 * sd(dif) / Math.sqrt(20)).toFixed(2)}]`)
}

// ───────────── (4) Potencia de la regla de Wilson con 20 semillas ─────────────
console.log('\n=== (4) Regla de Wilson (p0 = 0,95 y 0,90, n = 20): probabilidad de que salga CUMPLE según la p verdadera ===')
const comb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r }
for (const p0 of [0.95, 0.9]) { const linea = []
  for (const p of [0.99, 0.95, 0.9, 0.85, 0.8, 0.7]) { let P = 0; for (let k = 0; k <= 20; k++) if (Math.abs(zProp(k, 20, p0)) <= 2) P += comb(20, k) * p ** k * (1 - p) ** (20 - k); linea.push(`p=${p}: ${P.toFixed(2)}`) }
  console.log(`  p0 ${p0}: ` + linea.join(' · ')) }
console.log('  Wilson 95 % de 20/20: [0,839, 1] → con 20 de 20 no se puede afirmar p ≥ 0,90 al 95 %; solo que no se refuta.')
