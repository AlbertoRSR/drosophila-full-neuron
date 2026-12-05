// Réplica LOCAL del «paso a la mitad» de banco/m3b/pruebas/numericas.js (300 ms nada, 500 ms de I1 = 30 pA, rampa 0→120 pA en 1 s, 300 ms nada),
// (dt 0,1; dtSub) frente a (dt 0,05; dtSub/2), para elegir el subpaso de full-A2. Diferencia cuadrática media del V cada 1 ms fuera de ±5 ms de
// los disparos. Cuenta ligera; la prueba oficial la corre el técnico. Uso: node paso_mitad_local.js <carpeta> <dtSub>
'use strict'
const path = require('path'), fs = require('fs'), carpeta = process.argv[2], sub = +process.argv[3]
const M = require(path.join(__dirname, '..', '..', '..', 'modelos', carpeta, 'modelo.js'))
const P = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', 'modelos', carpeta, 'parametros.json')))
const I = t => t < 300 ? 0 : t < 800 ? 30 : t < 1800 ? 120 * (Math.floor(t - 800) + 0.5) / 1000 : 0
function correr(dt, dtSub) { const c = M.crearPoblacion([0], P, { dt, dtSub, tausExc: [2, 2, 2], tauInhI: 5 }).neus[0], v = []
  const n = Math.round(2100 / dt), cada = Math.round(1 / dt)
  for (let i = 0; i < n; i++) { c.paso({ Iel: I(i * dt) }); if ((i + 1) % cada === 0) v.push(c.v()) }
  return { v, d: c.tDisparos.slice() } }
const a = correr(0.1, sub), b = correr(0.05, sub / 2)
const lejos = t => [...a.d, ...b.d].every(s => Math.abs(s - t) > 5)
let s2 = 0, nn = 0; for (let i = 0; i < a.v.length; i++) if (lejos(i + 1)) { s2 += (a.v[i] - b.v[i]) ** 2; nn++ }
console.log(JSON.stringify({ carpeta, dtSub: sub, disparos: [a.d.length, b.d.length], t: [a.d.map(x => +x.toFixed(2)), b.d.map(x => +x.toFixed(2))], rms_mV: +Math.sqrt(s2 / nn).toFixed(3) }))
