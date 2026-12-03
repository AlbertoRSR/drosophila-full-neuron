// COPIA de motor/h10_grupos.js para el banco (el PC de Alberto no ve motor/h10_grupos.js ni descargas/); solo cambia la ruta del CSV. Banco, 22/11/2026.
// equipo/motor/h10_grupos.js (técnico, 22/11/2026; PLAN §12.9 y §12.11). NO es parte del motor (no cambia su sha): arma la opción `entradaRed` de H10
// con la tabla de FlyWire (descargas/h10/entradas_7178.csv) y los valores DECIDIDOS por el director (§12.11):
//   media 'dentro' · ACh: E 0 mV, caída τ 3,43 ms (2,38 ms es el tiempo a la mitad: 2,38/ln 2), subida 1,10 ms (Kazama y Wilson 2008 🟢)
//   GABA (LN_inh): caída 3,7 ms, subida 0,80 ms (Su y O'Dowd 2003 🟢) · tasas ORN 8, PN 3, LN 4,6 Hz (🟢, lecturas/h10-red-espontanea.md §2)
// Lo que el banco recorre en su margen SIN elegir (regla 20261122-015323): ECl (−74 / −121), peso g_GABA/g_ACh (1 / 2), tasa de las LN (1,8 / 4,6 / 7,4), y la escala (CAL con D6).
// Uso: const { entradaRedH10 } = require('.../motor/h10_grupos.js'); opciones.entradaRed = entradaRedH10({ ECl: -74, peso: 2, escala_nS: x, semilla: s })
'use strict'
const fs = require('fs'), path = require('path')
const CSV = path.join(__dirname, 'h10_entradas_7178.csv')   // COPIA del banco (para el PC de Alberto): idéntica a descargas/h10/entradas_7178.csv
let filas = null
const nDe = g => { if (!filas) filas = fs.readFileSync(CSV, 'utf8').trim().split('\n').slice(1).map(l => l.split(',')); return filas.filter(f => f[1] === g).map(f => +f[2]) }
const TAU_ACH = 2.38 / Math.LN2   // 3,434 ms
function entradaRedH10({ ECl, peso, escala_nS, semilla, tasaLN = 4.6, tasaORN = 8, tasaPN = 3, neuronas = [0] }) {
  if (typeof ECl !== 'number' || !(peso > 0) || !(escala_nS >= 0) || !Number.isInteger(semilla)) throw new Error('entradaRedH10: hay que dar ECl, peso, escala_nS y semilla')
  const ach = (nombre, tasa) => ({ nombre, n: nDe(nombre), tasa_Hz: tasa, E_mV: 0, tauCaida_ms: TAU_ACH, tauSubida_ms: 1.10, peso: 1 })
  return { neuronas, semilla, escala_nS, media: 'dentro',
    grupos: [ach('ORN', tasaORN), ach('PN', tasaPN), ach('LN_ACh', tasaLN), { nombre: 'LN_inh', n: nDe('LN_inh'), tasa_Hz: tasaLN, E_mV: ECl, tauCaida_ms: 3.7, tauSubida_ms: 0.80, peso }] }
}
module.exports = { entradaRedH10, TAU_ACH, CSV }
