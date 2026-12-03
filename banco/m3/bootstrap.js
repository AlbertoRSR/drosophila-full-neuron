// banco/m3/bootstrap.js — EL ÚNICO GUION DE INTERVALOS de la misión 3 (MISION §3 tarea 0.5). Matemático, 28/11/2026.
// Sustituye a banco/m2/d_bootstrap.js y matematicas/bootstrap_D.js (quedan como historia).
//
// Qué hace: remuestrea SEMILLAS (B = 2 000 por defecto). Si dos candidatos comparten semillas, remuestrea LAS MISMAS semillas en los dos y da
// el IC 95 % de la DIFERENCIA (bootstrap emparejado). Nunca compara dos intervalos sueltos.
// Intervalo OFICIAL: el «básico» [2θ̂ − q97,5 ; 2θ̂ − q2,5], que corrige el sesgo hacia arriba de la D remuestreada (al repetir semillas baja la
// dispersión del modelo y suben las z; revisión 2, 02 §3.9). Se dan también el de percentiles (para comparar con los jueces) y el corregido
// por sesgo (BC). Cuantiles: el valor ordenado n.º ⌈p·B⌉ (con B = 2 000: el 50.º y el 1 950.º, como 02-juez-matematico-d.js).
// Azar: Park-Miller con semilla 7 por defecto (la del juez matemático), un índice por semilla y remuestreo; reproducible.
//
// Uso como biblioteca:
//   emparejado(claves, fA, fB, { B, semilla }) → diferencia fA − fB sobre la misma muestra de claves
//   simple(claves, f, { B, semilla })          → IC de un solo estadístico
//   (claves: lista de semillas; f recibe una lista de claves con repeticiones y devuelve un número)
// Uso suelto (distancia D de la 3C, banco/f3/puntuacion_directa.js):
//   node banco/m3/bootstrap.js D <f2c_A.json> [<f2c_B.json>] [--dur 3] [--B 2000] [--semilla 7]
//   Con dos archivos: diferencia emparejada D(A) − D(B) en las semillas COMUNES (aviso con las que sobran). Sin semillas comunes: error.
'use strict'
const fs = require('fs'), path = require('path')
const parkMiller = (s = 7) => () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
// Φ⁻¹ (Acklam) y Φ, para el BC
function qnorm(p) { if (p <= 0) return -Infinity; if (p >= 1) return Infinity
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416]
  const pl = 0.02425; let q, r
  if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1) }
  if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1) }
  q = p - 0.5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1) }
function pnorm(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989422804014327 * Math.exp(-x * x / 2)
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - p : p }
const cuantil = (orden, p) => orden[Math.min(orden.length - 1, Math.max(0, Math.ceil(p * orden.length - 1e-9) - 1))]
const r4 = x => Number.isFinite(x) ? +x.toFixed(4) : x
// Resumen de una distribución bootstrap alrededor del valor de la muestra θ̂
function intervalos(theta, bs, nivel = 0.95) {
  const o = [...bs].filter(Number.isFinite).sort((x, y) => x - y), a = (1 - nivel) / 2, B = o.length
  const lo = cuantil(o, a), hi = cuantil(o, 1 - a)
  const menor = o.filter(x => x < theta).length + 0.5 * o.filter(x => x === theta).length, z0 = qnorm(Math.min(1 - 1 / (2 * B), Math.max(1 / (2 * B), menor / B)))
  const zA = qnorm(a), bc = [cuantil(o, pnorm(2 * z0 + zA)), cuantil(o, pnorm(2 * z0 - zA))]
  const m = o.reduce((s, x) => s + x, 0) / B
  return { valor: r4(theta), B, basico: [r4(2 * theta - hi), r4(2 * theta - lo)], percentil: [r4(lo), r4(hi)], bc: bc.map(r4), media_bootstrap: r4(m), sesgo: r4(m - theta),
    P_mayor_que_0: r4(o.filter(x => x > 0).length / B), P_menor_que_0: r4(o.filter(x => x < 0).length / B), todos_iguales: o[0] === o[B - 1] }
}
const remuestras = (n, B, u) => Array.from({ length: B }, () => Array.from({ length: n }, () => Math.floor(u() * n)))
function simple(claves, f, { B = 2000, semilla = 7 } = {}) {
  const u = parkMiller(semilla), I = remuestras(claves.length, B, u), theta = f(claves)
  return intervalos(theta, I.map(ix => f(ix.map(i => claves[i])))) }
// Emparejado: las MISMAS claves remuestreadas en los dos. Decide: el IC oficial (básico) excluye el 0
function emparejado(claves, fA, fB, { B = 2000, semilla = 7 } = {}) {
  if (claves.length < 3) throw new Error(`bootstrap emparejado con ${claves.length} semillas comunes: hacen falta ≥ 3 (MISION §4.7)`)
  const u = parkMiller(semilla), I = remuestras(claves.length, B, u), a = fA(claves), b = fB(claves), dif = []
  for (const ix of I) { const k = ix.map(i => claves[i]); dif.push(fA(k) - fB(k)) }
  const r = intervalos(a - b, dif), [lo, hi] = r.basico
  return { A: r4(a), B_: r4(b), semillas: claves.length, ...r, excluye_0: r.todos_iguales ? false : (lo > 0 || hi < 0), signo: r.todos_iguales ? 0 : lo > 0 ? 1 : hi < 0 ? -1 : 0 } }
// Semillas comunes de dos mapas { semilla: dato }
function comunes(mA, mB) { const kA = Object.keys(mA), kB = new Set(Object.keys(mB))
  return { comunes: kA.filter(k => kB.has(k)).sort((x, y) => +x - +y), soloA: kA.filter(k => !kB.has(k)), soloB: [...kB].filter(k => !(k in mA)) } }

module.exports = { emparejado, simple, intervalos, comunes, parkMiller, cuantil, qnorm, pnorm }

if (require.main === module) {
  const arg = process.argv.slice(2), opt = (k, d) => arg.includes(k) ? arg[arg.indexOf(k) + 1] : d
  const [modo, ...resto] = arg, files = resto.filter((x, i) => /\.json$/.test(x) && !['--dur', '--B', '--semilla'].includes(resto[i - 1]))
  if (modo !== 'D' || !files.length) { console.error('uso: node banco/m3/bootstrap.js D <f2c_A.json> [<f2c_B.json>] [--dur 3] [--B 2000] [--semilla 7]'); process.exit(1) }
  const P = require(path.join(__dirname, '..', 'f3', 'puntuacion_directa.js')), DUR = +opt('--dur', 3), B = +opt('--B', 2000), semilla = +opt('--semilla', 7)
  const lee = f => { const S = JSON.parse(fs.readFileSync(path.resolve(f), 'utf8')).semillas, m = {}; for (const s of S) { const k = String(s.semilla ?? s.seed); if (k in m) throw new Error(`${f}: semilla ${k} repetida`); m[k] = s } return m }
  const D = m => ks => P.puntuar(ks.map(k => m[k]), { DUR }).distancia
  const out = { orden: 'node banco/m3/bootstrap.js ' + arg.join(' '), DUR, B, semilla_azar: semilla, archivos: files.map(f => path.basename(f)) }
  if (files.length === 1) { const m = lee(files[0]), ks = Object.keys(m); out.D = simple(ks, D(m), { B, semilla }) }
  else { const mA = lee(files[0]), mB = lee(files[1]), c = comunes(mA, mB)
    if (c.comunes.length < 3) { console.error(`NO EMPAREJABLES: ${c.comunes.length} semillas comunes. Corre las mismas semillas en los dos (MISION §4.5).`); process.exit(2) }
    if (c.soloA.length || c.soloB.length) out.aviso = `semillas que no entran (no comunes): A ${c.soloA.join(',') || '—'} · B ${c.soloB.join(',') || '—'}`
    out.semillas_comunes = c.comunes; out.diferencia_D_A_menos_B = emparejado(c.comunes, D(mA), D(mB), { B, semilla }) }
  console.log(JSON.stringify(out, null, 1)) }
