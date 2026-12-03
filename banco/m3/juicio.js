// banco/m3/juicio.js — LA REGLA DE CÁLCULO ÚNICA de la misión 3 (MISION §2.1). Matemático, 28/11/2026 (tarea 0.5).
// Nadie juzga a mano: toda exigencia numérica pasa por aquí. No simula; no lee resultados (eso lo hacen puntuacion_*.js y elegir.js).
//
//   z = (valor del modelo − valor real) / √(σ_dato² + σ_modelo²)
//   σ_dato   = error del dato real (1 DE), de banco/m3/tolerancias.json (origen en informes/m3-tolerancias.md); NUNCA cableado aquí
//   σ_modelo = error de la media del modelo entre semillas = DE / √n
//   |z| ≤ 2 → CUMPLE · 2 < |z| ≤ 3 → SIN DECIDIR · |z| > 3 → FALLA (y refuta la hipótesis que lo produce, MISION §4.4)
//   exceso = max(0, |z| − 2) SIN recorte (MISION §2.2 y §9, M3-03); solo lo infinito (σ = 0) o no medible vale |z| = z_tope (tolerancias.json)
//
// Casos:
//  · valor con dato real y σ_dato ............ zValor(xs, real, σ_dato)
//  · recuento (disparos) ..................... zRecuento(xs, real): σ_dato = max(1, √real)
//  · banda (A2-g: 40 %–100 %) ................ zBanda(valor, σ, [a, b]): z = 0 dentro; fuera, distancia al borde / σ
//  · sí/no por semilla (A1, A2-r, R1, R7) .... zProporcion(k, n, p0): z de Wilson (de «puntuación») = (p̂ − p0)/√(p0(1−p0)/n), solo cuenta
//      quedarse CORTO (z > 0 → 0). Es exactamente la regla «p0 dentro del intervalo de Wilson a |z| errores»: |z| ≤ 2 ⇔ p0 dentro del
//      Wilson al nivel 2; > 3 ⇔ fuera del Wilson al nivel 3. Se da además el Wilson del 95 % de p̂.
//
// Uso como biblioteca: const J = require('./juicio.js'); J.zValor([...], −45.3, 0.5) → { valor, real, sigma_dato, sigma_modelo, z, estado, exceso }
// Uso suelto: node banco/m3/juicio.js valor <real> <σ_dato> x1 x2 …  |  recuento <real> x1 x2 …  |  proporcion <k> <n> <p0>
// Otro archivo de tolerancias: variable M3_TOLERANCIAS=<ruta>.
'use strict'
const fs = require('fs'), path = require('path'), crypto = require('crypto')
const RUTA_TOL = process.env.M3_TOLERANCIAS ? path.resolve(process.env.M3_TOLERANCIAS) : path.join(__dirname, 'tolerancias.json')
let _T = null
function tolerancias() { if (!_T) { const txt = fs.readFileSync(RUTA_TOL, 'utf8'); _T = JSON.parse(txt); _T._ruta = RUTA_TOL; _T._sha256 = crypto.createHash('sha256').update(txt).digest('hex') } return _T }
const media = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : NaN
const sd = a => { if (a.length < 2) return 0; const m = media(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)) }
const mediana = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n ? (n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2) : NaN }
const r4 = x => Number.isFinite(x) ? +x.toFixed(4) : x

function estado(z) { const U = tolerancias().umbrales_z, a = Math.abs(z)
  if (!Number.isFinite(a) && Number.isNaN(z)) return 'SIN DATO'
  return a <= U.cumple ? 'CUMPLE' : a <= U.falla ? 'SIN DECIDIR' : 'FALLA' }
// Sin recorte (MISION §9, M3-03): solo lo infinito o no medible vale z_tope
function exceso(z) { const T = tolerancias(), a = Number.isFinite(z) ? Math.abs(z) : T.z_tope
  return Math.max(0, a - T.umbrales_z.cumple) }
function sale(o) { o.estado = estado(o.z); o.exceso = r4(exceso(o.z)); o.z = r4(o.z); return o }

// Valor medido en cada semilla frente a un dato real con su σ_dato. sigmaModeloMin: suelo del error del modelo (p. ej. Poisson), opcional.
function zValor(xs, real, sigmaDato, { sigmaModeloMin = 0, valor = null } = {}) {
  const v = xs.filter(Number.isFinite), n = v.length
  if (!n) return sale({ tipo: 'valor', n: 0, valor: null, real, sigma_dato: sigmaDato, sigma_modelo: null, z: -tolerancias().z_tope, nota: 'no medible en ninguna semilla: cuenta como FALLA' })
  const m = valor != null ? valor : media(v), sm = Math.max(sd(v) / Math.sqrt(n), sigmaModeloMin)
  const den = Math.sqrt(sigmaDato ** 2 + sm ** 2)
  const z = den > 0 ? (m - real) / den : (m === real ? 0 : Math.sign(m - real) * Infinity)
  return sale({ tipo: 'valor', n, valor: r4(m), real, sigma_dato: sigmaDato, sigma_modelo: r4(sm), z }) }
// Recuentos: σ_dato = max(1, √real) (MISION §2.1)
const sigmaRecuento = real => Math.max(1, Math.sqrt(Math.max(0, real)))
function zRecuento(xs, real, opc = {}) { const o = zValor(xs, real, sigmaRecuento(real), opc); o.tipo = 'recuento'; return o }
// Banda [a, b] con el error σ del valor (sin σ_dato: exigencia de forma)
function zBanda(valor, sigma, [a, b]) {
  if (!Number.isFinite(valor)) return sale({ tipo: 'banda', valor: null, banda: [a, b], sigma, z: -tolerancias().z_tope, nota: 'no medible: FALLA' })
  const d = valor < a ? valor - a : valor > b ? valor - b : 0
  const z = d === 0 ? 0 : sigma > 0 ? d / sigma : Math.sign(d) * Infinity
  return sale({ tipo: 'banda', valor: r4(valor), banda: [a, b], sigma: r4(sigma), z }) }
// Intervalo de Wilson de k/n al nivel z (1,96 = 95 %)
function wilson(k, n, z = 1.96) { if (!n) return [0, 1]
  const p = k / n, z2 = z * z, c = (p + z2 / (2 * n)) / (1 + z2 / n), h = z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n)) / (1 + z2 / n)
  return [Math.max(0, c - h), Math.min(1, c + h)] }
// Sí/no por semilla: exigencia «p ≥ p0». z de Wilson con el error bajo la hipótesis p = p0; solo cuenta quedarse corto.
function zProporcion(k, n, p0) {
  if (!n) return sale({ tipo: 'proporcion', k, n, p0, p: null, z: -tolerancias().z_tope, nota: 'sin semillas' })
  const p = k / n, s = Math.sqrt(p0 * (1 - p0) / n), zc = s > 0 ? (p - p0) / s : (p >= p0 ? 0 : -Infinity)
  return sale({ tipo: 'proporcion', k, n, p0, p: r4(p), wilson95: wilson(k, n).map(r4), z_crudo: r4(zc), z: Math.min(0, zc) }) }
// Suma de excesos de un bloque (objeto { clave: juicio })
const sumaExcesos = js => r4(Object.values(js).reduce((s, j) => s + (j && Number.isFinite(j.exceso) ? j.exceso : 0), 0))
// La peor de varias (p. ej. «cada una de las 4 Full»): la de mayor exceso
const peor = js => js.reduce((a, b) => (b.exceso > a.exceso || (b.exceso === a.exceso && Math.abs(b.z) > Math.abs(a.z))) ? b : a)

module.exports = { tolerancias, estado, exceso, zValor, zRecuento, zBanda, zProporcion, wilson, sigmaRecuento, sumaExcesos, peor, media, sd, mediana }

if (require.main === module) {
  const [modo, ...a] = process.argv.slice(2), num = a.map(Number)
  let r
  if (modo === 'valor') r = zValor(num.slice(2), num[0], num[1])
  else if (modo === 'recuento') r = zRecuento(num.slice(1), num[0])
  else if (modo === 'proporcion') r = zProporcion(num[0], num[1], num[2])
  else { console.error('uso: node banco/m3/juicio.js valor <real> <σ_dato> x… | recuento <real> x… | proporcion <k> <n> <p0>'); process.exit(1) }
  console.log(JSON.stringify(r)) }
