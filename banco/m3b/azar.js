// banco/m3b/azar.js — AZAR PORTABLE DEL BANCO (misión 3 bis, 0.6; técnico, 04/12/2026; MISION §5.2, roles/tecnico.md).
// El ruido lo genera el BANCO, no el modelo, y es IGUAL para todos los modelos: la misma cantidad de números al azar por paso y por célula
// (POR_PASO = 2 normales), use lo que use el modelo. Es PORTABLE: solo usa operaciones que IEEE 754 redondea siempre igual (+, −, ×, ÷, √,
// enteros de 32 bits con Math.imul y >>>). NO usa Math.random, Math.log, Math.exp, Math.cos ni Math.sin, que pueden dar distinto en el
// último bit entre versiones de Node/V8 (PC con la app de Jarvis frente a servercasa con Node 22). Las funciones log, exp, cos y sin de
// aquí son series con reducción de rango exacta: precisión ≈ 1e−16 relativa, y sobre todo el MISMO resultado bit a bit en cualquier máquina.
// Prueba: banco/m3b/pruebas/igualdad_azar.js (huella sha256 de un millón de números, en el PC y en servercasa).
//
// Uso:
//   const A = require('banco/m3b/azar.js')
//   const g = A.generador(semilla)            // xoshiro128** sembrado con splitmix32; g.uniforme() en (0, 1); g.normal() N(0, 1)
//   const ou = A.ou({ media, sigma, tau_ms, dt_ms })   // proceso de Ornstein-Uhlenbeck: ou.paso(z) con z normal; x estacionario N(media, sigma²)
//   A.ruidoBanco(semilla, nCelulas)           // fuente del banco: .paso() devuelve Float64Array(nCelulas × POR_PASO) normales del paso
'use strict'

const POR_PASO = 2   // normales por célula y por paso del banco (ruido excitador e inhibidor), SIEMPRE, aunque el modelo no use ruido

/** splitmix32: siembra (entero) → secuencia de enteros de 32 bits (para inicializar el estado). */
function splitmix32(s) {
  let x = s >>> 0
  return () => { x = (x + 0x9e3779b9) >>> 0; let z = x; z = Math.imul(z ^ (z >>> 16), 0x85ebca6b) >>> 0; z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35) >>> 0; return (z ^ (z >>> 16)) >>> 0 }
}

/** xoshiro128** (Blackman y Vigna 2018): 4 × 32 bits; solo operaciones enteras exactas. */
function generador(semilla) {
  if (!Number.isInteger(semilla)) throw new Error('azar: la semilla debe ser un entero')
  const sm = splitmix32(semilla ^ 0x5eed3b15), s = new Uint32Array(4)
  for (let k = 0; k < 4; k++) s[k] = sm()
  if (!(s[0] | s[1] | s[2] | s[3])) s[0] = 1
  const rotl = (x, k) => ((x << k) | (x >>> (32 - k))) >>> 0
  const u32 = () => {
    const r = Math.imul(rotl(Math.imul(s[1], 5) >>> 0, 7), 9) >>> 0, t = (s[1] << 9) >>> 0
    s[2] ^= s[0]; s[3] ^= s[1]; s[1] ^= s[2]; s[0] ^= s[3]; s[2] ^= t; s[3] = rotl(s[3], 11)
    return r
  }
  // uniforme en (0, 1) con 53 bits: (a·2^26 + b + 0,5) / 2^53 (a: 27 bits, b: 26 bits), nunca 0 ni 1
  const uniforme = () => { const a = u32() >>> 5, b = u32() >>> 6; return (a * 67108864 + b + 0.5) / 9007199254740992 }
  let guardada = null
  const normal = () => {   // Box-Muller con log, cos y sin portables; las dos normales de cada pareja se usan (cantidad fija de uniformes)
    if (guardada !== null) { const z = guardada; guardada = null; return z }
    const u1 = uniforme(), u2 = uniforme(), r = Math.sqrt(-2 * logP(u1)), cs = cosSen2pi(u2)
    guardada = r * cs[1]; return r * cs[0]
  }
  return { u32, uniforme, normal, estado: () => Array.from(s).concat(guardada === null ? [] : [guardada]) }
}

const LN2 = 0.6931471805599453, PI_2 = 1.5707963267948966

/** log natural portable para x > 0 (normal): x = m·2^e con m en [√½, √2) (exacto), log m = 2·atanh((m−1)/(m+1)) en serie. */
function logP(x) {
  if (!(x > 0) || !Number.isFinite(x)) throw new Error('logP: x > 0 y finito')
  let e = 0, m = x
  while (m < 0.7071067811865476) { m *= 2; e-- }
  while (m >= 1.4142135623730951) { m /= 2; e++ }
  const s = (m - 1) / (m + 1), s2 = s * s
  let t = s, sum = 0
  for (let k = 1; k <= 41; k += 2) { sum += t / k; t *= s2 }
  return 2 * sum + e * LN2
}

/** exp portable: x/2^n (exacto) con |x/2^n| ≤ 1/1024, Taylor de 12 términos y n cuadrados (error relativo ≈ 2^n·1e−16: ≤ 1e−13 para |x| ≤ 1).
 *  Para las constantes del banco (p. ej. e^(−dt/τ)); lo que importa es que dé lo mismo bit a bit en todas las máquinas. */
function expP(x) {
  if (!Number.isFinite(x)) throw new Error('expP: x finito')
  if (x < -700) return 0
  let n = 0, r = x
  while (Math.abs(r) > 1 / 1024) { r /= 2; n++ }
  let t = 1, sum = 1
  for (let k = 1; k <= 12; k++) { t = t * r / k; sum += t }
  for (let k = 0; k < n; k++) sum *= sum
  return sum
}

/** [cos(2πu), sen(2πu)] portables para u en [0, 1): cuadrante exacto (4u), ángulo ≤ π/4 y series de Taylor. */
function cosSen2pi(u) {
  const q4 = u * 4, q = Math.floor(q4), g = q4 - q   // exactos (u·4 y la resta son exactas en coma flotante)
  let c, s
  if (g <= 0.5) { const p = g * PI_2; [c, s] = cs(p) } else { const p = (1 - g) * PI_2; const r = cs(p); c = r[1]; s = r[0] }
  switch (q & 3) { case 0: return [c, s]; case 1: return [-s, c]; case 2: return [-c, -s]; default: return [s, -c] }
}
function cs(p) {   // |p| ≤ π/4: cos y sen por Taylor (hasta p^22: error < 1e−19)
  const p2 = p * p
  let tc = 1, ts = p, c = 1, s = p
  for (let k = 1; k <= 11; k++) { tc = -tc * p2 / ((2 * k - 1) * (2 * k)); ts = -ts * p2 / ((2 * k) * (2 * k + 1)); c += tc; s += ts }
  return [c, s]
}

/** Ornstein-Uhlenbeck exacto en la rejilla: x ← μ + (x − μ)·a + σ·√(1 − a²)·z, a = e^(−dt/τ) (expP). Empieza en x0 (por defecto, la media). */
function ou({ media = 0, sigma, tau_ms, dt_ms, x0 = null }) {
  if (!(sigma >= 0) || !(tau_ms > 0) || !(dt_ms > 0)) throw new Error('ou: sigma ≥ 0, tau_ms > 0, dt_ms > 0')
  const a = expP(-dt_ms / tau_ms), b = sigma * Math.sqrt(1 - a * a)
  let x = x0 === null ? media : x0
  return { paso(z) { x = media + (x - media) * a + b * z; return x }, get x() { return x }, a, b }
}

/** Fuente de ruido del banco: n células × POR_PASO normales por paso, de UN generador sembrado con la semilla de la corrida. */
function ruidoBanco(semilla, nCelulas = 1) {
  const g = generador(semilla), buf = new Float64Array(nCelulas * POR_PASO)
  let pasos = 0
  return { POR_PASO, paso() { for (let k = 0; k < buf.length; k++) buf[k] = g.normal(); pasos++; return buf }, get pasos() { return pasos }, generador: g }
}

module.exports = { POR_PASO, generador, logP, expP, cosSen2pi, ou, ruidoBanco, splitmix32 }
