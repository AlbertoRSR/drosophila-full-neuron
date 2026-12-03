// matematicas/juguetes_red.js — juguetes para probar banco/f3/puntuacion_red.js (A1–A3). Matemático, 26/11/2026. No simula la red.
// Fabrica JSON con el formato de entrega/full-v2/integrar.js (olor de 2 s): 8 Full (4 lLN2F_b, una es la 7178; 4 lLN2F_a) con trenes de Poisson
// de tasa conocida, y las poblaciones de una corrida real de referencia (para que A4 no cambie).
// Uso: node matematicas/juguetes_red.js <carpeta_salida> <archivo_referencia_x4.json>
//  perfecto: callada en reposo; con el olor, 120·e^(−t/80 ms) + 25·e^(−t/300 ms) Hz (da ≈ 84 de pico Hanning, ≈ 12 a 0,3 s, ≈ 4 a 0,55 s, < 1 desde 1,3 s)
//  reposo5: el perfecto + 5 Hz todo el rato (falla A1 y el sostenido)
//  tonico: callada en reposo; con el olor, 45 + 60·e^(−t/100 ms) Hz (pico ≈ 84 pero no se apaga: falla A3)
//  actual: como la Full actual de la red: 40 Hz en reposo, 300·e^(−t/60) + 70 con el olor (falla A1, A2 y A3)
// Cada uno con 3, 12 y 16 semillas (sufijo _n3/_n12/_n16; 16 = finalistas, P2-18).
'use strict'
const fs = require('fs'), path = require('path')
const [OUT, REF] = process.argv.slice(2); if (!OUT || !REF) { console.error('uso: node juguetes_red.js <carpeta> <ref_x4.json>'); process.exit(1) }
fs.mkdirSync(OUT, { recursive: true })
const ref = JSON.parse(fs.readFileSync(REF, 'utf8'))
const prng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const T0 = 2000, OL = 2000, ON = 20   // olor a los 2 s; la respuesta empieza 20 ms después (sin tubo)
const perfiles = {
  perfecto: t => t < T0 + ON || t > T0 + OL ? 0 : 120 * Math.exp(-(t - T0 - ON) / 80) + 25 * Math.exp(-(t - T0 - ON) / 300),
  reposo5: t => 5 + (t < T0 + ON || t > T0 + OL ? 0 : 120 * Math.exp(-(t - T0 - ON) / 80) + 25 * Math.exp(-(t - T0 - ON) / 300)),
  tonico: t => t < T0 + ON || t > T0 + OL ? 0 : 45 + 60 * Math.exp(-(t - T0 - ON) / 100),
  actual: t => t < T0 + ON || t > T0 + OL ? 40 : 70 + 300 * Math.exp(-(t - T0 - ON) / 60),
}
const nombres = ['lLN2F_b', 'lLN2F_b', 'lLN2F_b', 'lLN2F_b', 'lLN2F_a', 'lLN2F_a', 'lLN2F_a', 'lLN2F_a']
let n = 0
for (const [nom, r] of Object.entries(perfiles)) for (const NS of [3, 12, 16]) for (let s = 1; s <= NS; s++) {
  const rnd = prng(s * 7919 + nom.length * 104729 + NS)
  const full = nombres.map((tipo, i) => { const ts = []; for (let t = 0; t < T0 + OL; t++) if (rnd() < r(t + 0.5) / 1000) ts.push(t + rnd()); return { k: i, idx: i, tipo, es7178: i === 0, ts } })
  const cand = `jug-${nom}_n${NS}`
  fs.writeFileSync(path.join(OUT, `integrar_${cand}_o${OL}_s${s}.json`), JSON.stringify({ cand, semilla: s, olor_ms: OL, t_olor_ms: T0, full, poblaciones: ref.poblaciones, hist_10ms: ref.hist_10ms })); n++ }
// la referencia A4
fs.writeFileSync(path.join(OUT, 'integrar_red-actual_o2000_s1.json'), JSON.stringify({ ...ref, cand: 'red-actual', semilla: 1 }))
console.log(`${n} corridas de juguete en ${OUT}`)
