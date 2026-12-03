// Diagnóstico del MÉTODO de lectura (banco, 21/11): mismas tiradas leídas sin pluma (PLUMA 0, como la prueba 30) y con pluma de 1 px (banco común).
// Casos: umbral −40 (con disparos) y umbral +1000 (sin disparos, como la calibración del ruido de la prueba 30). 10 semillas.
const B = require('./banco_full.js'), cfg0 = { ...B.leerConfig({}), d17: 0, dur: 5700, lectura: 'png' }   // diagnóstico histórico de la lectura png
const K = ['D1_v_antes', 'D3_meseta', 'D6_sd', 'D6_r19', 'D6_r38', 'D6_r57', 'D6_r95', 'D13_sd_antes', 'D13_r19', 'D13_r95', 'D11_vmax']
const R = B.real(), RM = B.medir(R.cols, R.sp, R.off)
console.log('real: ' + K.map(k => k + ' ' + RM[k].toFixed(2)).join(' · '))
for (const umbral of [-40, 1000]) {
  const acc = { 0: {}, 1: {} }; for (const r of [0, 1]) for (const k of K) acc[r][k] = 0
  for (let s = 1; s <= 10; s++) { const o = B.corre({ ...cfg0, umbral }, s); for (const r of [0, 1]) { const m = B.medir(B.columnasSim(o, r), o.sp, o.off); for (const k of K) acc[r][k] += m[k] / 10 } }
  for (const r of [0, 1]) console.log(`umbral ${umbral} · pluma ${r}: ` + K.map(k => k + ' ' + acc[r][k].toFixed(2)).join(' · '))
}
