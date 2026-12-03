// matematicas/juguetes_puntuacion.js — modelos de JUGUETE para probar la puntuación directa (MISION §3.1; PLAN-2 §P2-8; L-29).
// Matemático, 26/11/2026. No simula nada: fabrica archivos de semillas con el MISMO formato que banco/resultados/f2c_*.json
// (las claves que lee banco/f3/puntuacion_directa.js) para modelos cuyo orden correcto se sabe de antemano.
//
// Uso: node matematicas/juguetes_puntuacion.js <carpeta_salida> [DUR=6|3]
//   Escribe f2c_jug_<familia>_<juguete>.json. Con DUR=3 todos los tiempos de la 3C se multiplican por 0,5 (escalón de 3 s, vía V4).
//
// Familias (30 semillas cada juguete; el ruido entre semillas es pequeño y conocido):
//   A «solo cambia el número»: los tres disparan por primera vez a 0,169 s, con el voltaje real y altura 27,5 mV; solo cambia el recuento.
//   B «realistas»: 1 disparo = como el motor 3 r4 (primero a 0,20 s, altura en el soma ≈ 1 mV); 40 disparos = como la fase 1
//     (primero a 0,002 s, 24 disparos antes de 2 s y 16 después, sin forma de disparo → sin altura).
//   C «adversa»: como B, pero el de 1 disparo además dispara en reposo en 3 de 30 semillas (R1 falla). Reproduce el caso real
//     fase 1 (3/5) por delante del r5 de ruido sináptico (3/6) en la lista del 26/11.
//   D «extra»: callado (0 disparos, voltaje perfecto, sin altura) y tónico (8 disparos regulares, sin frenar).
// Orden correcto exigido: perfecto > 1 disparo > 40 disparos en A, B y C. En D se informa (no hay orden «de libro»).
'use strict'
const fs = require('fs'), path = require('path')
const OUT = process.argv[2]; if (!OUT) { console.error('uso: node juguetes_puntuacion.js <carpeta> [DUR=6|3]'); process.exit(1) }
const DUR = +((process.argv.find(a => /^DUR=/.test(a)) || 'DUR=6').slice(4)); if (![3, 6].includes(DUR)) throw new Error('DUR tiene que ser 3 o 6')
const K = DUR / 6   // factor de tiempo
fs.mkdirSync(OUT, { recursive: true })
// valores reales (salida de L.real3C() con la lectura vectorial; se copian para no depender del motor) — 🟡 figuras/bm3C.md
const REAL = { D1_v_antes: -45.314, D3_meseta: -23.572, D5_cambio: -0.690, D11_vmax: -17.625, D12_antesTardios: 0.671, DD_deriva: -0.046 / K,
  D15_v_01: -44.936, D15_min: -46.118, D15_media_08_18: -45.885, D4_v30: null, D4_v50f3: null, D4_v100: null }
const T3C = [0.169, 0.594, 0.870, 1.004, 2.081, 2.885, 4.222, 5.981]
// PRNG con semilla (mulberry32) + normal (Box-Muller)
const prng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
let rnd = prng(12345); const N = (m = 0, s = 1) => m + s * Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd())
// ventanas del banco (banco_full.js medir, lectura vectorial: esc = 1,045 t − 0,020 sobre la escala vieja), con el tiempo × K
const e = t => K * Math.max(0, 1.045 * t - 0.020)
function semilla(i, tiempos, { altura = 27.5, alturaSd = 1, reposoDisp = 0 } = {}) {
  const d = tiempos.map(t => t * K).filter(t => t >= 0 && t < DUR).sort((a, b) => a - b), c = (a, z) => d.filter(t => t >= a && t < z).length
  const s = { semilla: i + 1, D2_disp_antes: 0, D17_disp: reposoDisp, D17_v: N(-61.8, 0.35), tiempos: d,
    D7_primer: d.length ? d[0] : NaN, D8_grupo_05_1: c(e(0.5), e(1.0)), D9_tras2: d.filter(t => t > 2 * K).length, D10_total: d.length,
    V_1a2: c(e(1), e(2)), D9_ultimo: d.length ? d[d.length - 1] : NaN }
  for (const k of ['D1_v_antes', 'D3_meseta', 'D11_vmax', 'D15_v_01', 'D15_min', 'D15_media_08_18']) s[k] = N(REAL[k], 0.3)
  s.DD_deriva = N(REAL.DD_deriva, 0.05 / K)
  s.D4_v30 = N(-29.33, 0.5); s.D4_v50f3 = N(-27.23, 0.5); s.D4_v100 = N(-25.54, 0.5)
  s.D5_cambio = d.some(t => t > 0.2 * K && t < 5.2 * K) ? N(REAL.D5_cambio, 0.3) : NaN      // condicional: solo si hay disparos en 0,2–5,2 s
  s.D12_antesTardios = d.some(t => t > 2 * K) ? N(REAL.D12_antesTardios, 0.3) : NaN         // condicional: solo si hay disparos tras 2 s
  if (altura != null && d.length) s.D14_altura_soma = N(altura, alturaSd)
  return s }
const J = (t, a) => t.map(x => Math.max(0.001, x + N(0, a)))
const juguetes = {
  A_perfecto: i => semilla(i, J(T3C, 0.01)),
  A_1disparo: i => semilla(i, J([0.169], 0.01)),
  A_40disparos: i => semilla(i, J(Array.from({ length: 40 }, (_, k) => 0.169 + (5.98 - 0.169) * (k / 39) ** 1.3), 0.01)),
  B_perfecto: i => semilla(i, J(T3C, 0.01)),
  B_1disparo: i => semilla(i, J([0.20], 0.03), { altura: 1.2, alturaSd: 0.3 }),
  B_40disparos: i => semilla(i, [0.002, ...J(Array.from({ length: 23 }, (_, k) => 0.08 * (k + 1)), 0.02), ...J(Array.from({ length: 16 }, (_, k) => 2.05 + 0.245 * k), 0.02)], { altura: null }),
  C_perfecto: i => semilla(i, J(T3C, 0.01)),
  C_1disparo: i => semilla(i, J([0.20], 0.03), { altura: 1.2, alturaSd: 0.3, reposoDisp: i % 10 === 0 ? 1 : 0 }),
  C_40disparos: i => semilla(i, [0.002, ...J(Array.from({ length: 23 }, (_, k) => 0.08 * (k + 1)), 0.02), ...J(Array.from({ length: 16 }, (_, k) => 2.05 + 0.245 * k), 0.02)], { altura: null }),
  D_callado: i => semilla(i, [], { altura: null }),
  D_tonico8: i => semilla(i, J(Array.from({ length: 8 }, (_, k) => 0.169 + 0.73 * k), 0.01)),
}
for (const [nom, f] of Object.entries(juguetes)) {
  rnd = prng(nom.split('').reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7))
  const semillas = Array.from({ length: 30 }, (_, i) => f(i))
  fs.writeFileSync(path.join(OUT, `f2c_jug_${nom}.json`), JSON.stringify({ juguete: nom, duracion_escalon_s: DUR, semillas })) }
console.log(`${Object.keys(juguetes).length} juguetes (DUR=${DUR} s) en ${OUT}`)
