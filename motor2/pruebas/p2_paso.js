// motor2/pruebas/p2_paso.js (técnico, 22/11/2026). Prueba P2 del plano (informes/ingenieria-fase2.md §4): CONVERGENCIA del paso en trenes.
//   Casos (juego de prueba: números de juguete, solo fontanería): (a) escalón de 50 pA, 6 s, en el cuerpo; (b) escalón de 15 pA, 6 s; (c) «olor de juguete»: una
//   neurona que excita a la Full por las ramas (sinapsis del motor, w 1000: ráfagas de ≈ 16 sucesos en 2 ms cada 100 ms de 1 a 3 s; con menos, la neurona de juguete no dispara por las ramas) más 10 pA en el cuerpo, 6 s, dentro de motor2 (dt 0,05 y 0,1).
//   dtSub 0,1 · 0,05 · 0,025 · 0,0125 con CN (θ 0,5) y EI (θ 1); referencia CN con 0,00625.
//   CRITERIO (escrito antes): con CN y dtSub 0,025, en los tres casos: el MISMO número de disparos que la referencia, error máx. del instante (cruce interpolado
//   de la SIZ) < 0,05 ms en todo el tren, y ninguna oscilación > 0,1 mV en la SIZ entre disparos (|V[n+1] − 2V[n] + V[n−1]| por subpaso, a más de 5 ms de un
//   cruce; medida en (a) y (b), donde se registra cada subpaso); y el caso (c) con dt del motor 0,1 igual que con 0,05 (mismo número, < 0,05 ms). Si falla: EI con 0,01 (plano §2.3).
'use strict'
const { F2, juego, cabecera } = require('./comun.js'), path = require('path'), M2 = require(path.join(__dirname, '..', 'flybrain-real.js'))
cabecera('P2 · paso de tiempo'); let fallos = 0
const P = juego()
function sola(I, dtSub, theta) { const dt = Math.max(dtSub, 0.05), S = F2.crearSola(P, { dt, dtSub, theta }), n = S.neurona, rec = []
  n.alSubpaso = (nn, s) => rec.push(nn.V[nn.M.kDis]); S.run(200); S.setCurrent(0, I); S.run(6000); return { t: n.tCruces.slice(), rec, h: n.h } }
function olor(dtSub, theta, dt0 = 0.05) { const dt = Math.max(dt0, dtSub), b = M2.createBrainReal({ R: [630, 500], C: [13.5, 10], V0: [-63, -60], dist: [1000, 1000] }, { rowptr: new Uint32Array([0, 0, 1]), post: new Uint32Array([0]), w: new Int16Array([1000]) },
    { dt, full2: { idx: [0], param: P, dtSub, theta } }), rec = []
  let s = 12345 >>> 0; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
  b.setCurrent(0, 10); for (let q = 0; q < 60000; q++) { const t = q * 0.1; if (t >= 1000 && t < 3000 && (q % 1000) < 20 && r() < 0.8) b.disparar(1); b.run(0.1) }
  return { t: b.full2(0).cruces } }
const comparar = (x, ref) => { if (x.t.length !== ref.t.length) return { n: x.t.length, err: Infinity }; let e = 0; for (let k = 0; k < x.t.length; k++) e = Math.max(e, Math.abs(x.t[k] - ref.t[k])); return { n: x.t.length, err: e } }
function oscil(x) { const h = x.h, lejos = k => x.t.every(tc => Math.abs((k + 1) * h - tc) > 5); let m = 0
  for (let k = 1; k < x.rec.length - 1; k++) if (lejos(k)) m = Math.max(m, Math.abs(x.rec[k + 1] - 2 * x.rec[k] + x.rec[k - 1])); return m }
for (const [nom, fn] of [['(a) 50 pA', (d, th) => sola(50, d, th)], ['(b) 15 pA', (d, th) => sola(15, d, th)], ['(c) olor de juguete', (d, th) => olor(d, th)]]) {
  const ref = fn(0.00625, 0.5); console.log(`${nom}: referencia CN 0,00625 → ${ref.t.length} disparos (${ref.t.slice(0, 5).map(t => t.toFixed(3)).join(', ')}${ref.t.length > 5 ? '…' : ''})`)
  for (const th of [0.5, 1]) for (const d of [0.1, 0.05, 0.025, 0.0125]) { const x = fn(d, th), c = comparar(x, ref), o = x.rec && x.rec.length ? oscil(x) : NaN
    const clave = th === 0.5 && d === 0.025, ok = c.n === ref.t.length && c.err < 0.05 && !(o > 0.1)
    if (clave && !ok) fallos++
    console.log(`   ${th === 0.5 ? 'CN' : 'EI'} dtSub ${d}: ${c.n} disparos · error máx. del instante ${Number.isFinite(c.err) ? c.err.toFixed(4) + ' ms' : 'NÚMERO DISTINTO'}${Number.isNaN(o) ? '' : ` · oscilación máx. SIZ entre disparos ${o.toExponential(2)} mV`}${clave ? (ok ? '  ✓ (caso que decide)' : '  ✗ (caso que decide)') : ''}`) } }
// INFORMACIÓN (no cambia el criterio): condicionamiento físico del caso (b). ¿Cuánto mueve los instantes una perturbación despreciable de la entrada
//   (+0,001 pA en 15 pA), con el paso de la referencia? Si eso ya mueve los disparos más que el error numérico, el instante no está bien definido en ese caso.
{ const r0 = sola(15, 0.00625, 0.5), r1 = sola(15.001, 0.00625, 0.5), c = comparar(r1, r0)
  console.log(`(b) información: +0,001 pA (CN 0,00625) mueve los instantes hasta ${Number.isFinite(c.err) ? c.err.toFixed(3) + ' ms' : 'NÚMERO DISTINTO'} (${r1.t.map((t, k) => (t - r0.t[k]).toFixed(3)).join(', ')} ms)`) }
{ const ref = olor(0.025, 0.5, 0.05), x = olor(0.025, 0.5, 0.1), c = comparar(x, ref), ok = c.n === ref.t.length && c.err < 0.05; if (!ok) fallos++
  console.log(`(c) dt del motor 0,1 frente a 0,05 (CN 0,025): ${c.n} / ${ref.t.length} disparos · error máx. ${Number.isFinite(c.err) ? c.err.toFixed(4) + ' ms' : 'NÚMERO DISTINTO'} → ${ok ? '✓' : '✗'}`) }
console.log(fallos ? `P2_FALLA (${fallos})` : 'P2_OK')
