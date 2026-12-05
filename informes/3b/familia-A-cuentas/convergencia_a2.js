// ¿Converge full-A2 al reducir el subpaso? 10 pulsos de 3 nA y 2 ms cada 100 ms desde el reposo (como numericas.js con PULSO_PA). Cuenta ligera.
'use strict'
const path = require('path'), fs = require('fs'), carpeta = process.argv[2] || 'full-A2'
const M = require(path.join(__dirname, '..', '..', '..', 'modelos', carpeta, 'modelo.js'))
const P = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', 'modelos', carpeta, 'parametros.json')))
function correr(dt, dtSub) {
  const c = M.crearPoblacion([0], P, { dt, dtSub, tausExc: [2, 2, 2], tauInhI: 5 }).neus[0], v = []
  const n = Math.round(1100 / dt), cada = Math.round(1 / dt)
  for (let i = 0; i < n; i++) { const t = i * dt; const I = (t % 100) < 2 && t < 1000 ? 3000 : 0; c.paso({ Iel: I }); if ((i + 1) % cada === 0) v.push(c.v()) }
  return { v, disparos: c.tDisparos.slice() }
}
const r = [[0.1, 0.025], [0.05, 0.0125], [0.025, 0.00625]].map(([a, b]) => ({ dt: a, dtSub: b, ...correr(a, b) }))
const rms = (x, y) => Math.sqrt(x.reduce((s, xi, i) => s + (xi - y[i]) ** 2, 0) / x.length)
console.log(JSON.stringify(r.map((x, i) => ({ dt: x.dt, dtSub: x.dtSub, disparos: x.disparos.length, t_disparos: x.disparos.map(t => +t.toFixed(2)), rms_frente_al_mas_fino_mV: +rms(x.v, r[2].v).toFixed(3) }))))
