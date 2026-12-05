// Diagnóstico de J6 = 0 (técnico, 04/12): ¿full-A puede disparar desde su reposo (−45,3 mV) con una entrada excitadora rápida?
// Entrada: corriente constante de 1 s (subida instantánea), (a) en el soma (Iel) o (b) repartida en el árbol como las sinápticas (exc del contrato,
// con τ enorme para que sea constante). Cuenta ligera, sin la cola; no es ningún protocolo del examen. Se cuentan disparos del propio modelo.
'use strict'
const path = require('path'), fs = require('fs'), M = require(path.join(__dirname, '..', '..', '..', 'modelos', 'full-A2', 'modelo.js'))
const P = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', '..', 'modelos', 'full-A2', 'parametros.json')))
Object.assign(P.valores, JSON.parse(process.argv[2] || '{}'))
const c = M.crearPoblacion([0], P, { dt: 0.1, dtSub: null, tausExc: [1e9, 1e9, 1e9], tauInhI: 5 }).neus[0]
const out = { reposo: +c.v().toFixed(2), soma: [], arbol: [] }
for (const I of [25, 50, 100, 200, 400, 800, 1600, 3200, 6400]) {
  for (const donde of ['soma', 'arbol']) {
    c.reposo(); let n = 0, vmax = -999
    for (let i = 0; i < 10000; i++) { n += c.paso(donde === 'soma' ? { Iel: I } : { exc: [I, 0, 0] }); vmax = Math.max(vmax, c.v()) }
    out[donde].push({ I_pA: I, disparos_1s: n, Vmax_soma: +vmax.toFixed(1), Vfin_soma: +c.v().toFixed(1) })
  }
}
console.log(JSON.stringify(out))
