// probar.js — comprueba que cada candidato funciona solo, fuera del banco (documentalista, 04/12/2026).
// Uso: node probar.js   (sin ruido; 2 s de reposo y 1 s con +20 pA en el soma; dt 0,1 ms; registro '3c', gSello 0).
const path = require('path')
for (const m of ['full-A2', 'full-B-sinJ4', 'full-C']) {
  const dir = path.join(__dirname, m), mod = require(path.join(dir, 'modelo.js'))
  const par = require(path.join(dir, 'parametros.json'))
  const opc = { dt: 0.1, dtSub: null, contexto: 'aislada', registro: '3c', celulas: [{ indice_cerebro: 0, tipo: 'LN2F_b', indice_red: 0 }],
                V0ref: -50, tausExc: [2, 5, 10], tauInhI: 10, Enic: 0, conRuido: false }
  const n = mod.crearPoblacion([0], par, opc).neus[0]
  let d0 = 0, d1 = 0, v0
  for (let i = 0; i < 20000; i++) d0 += n.paso({ Iel: 0 })
  v0 = n.v()
  for (let i = 0; i < 10000; i++) d1 += n.paso({ Iel: 20 })
  console.log(`${m}: V en reposo ${v0.toFixed(1)} mV, disparos 0–2 s ${d0}, con +20 pA 1 s ${d1}, V final ${n.v().toFixed(1)} mV`)
}
